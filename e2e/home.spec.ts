import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const headline = 'Product Owner que une negócio, tecnologia e qualidade.'

test('a home abre com o título da página e a proposta de valor', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle('Jessica Lima · PO técnica · AI Builder')
  await expect(page.getByRole('heading', { level: 1, name: headline })).toBeVisible()
})

test.describe('celular de 360 px (US03)', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('nome, proposta de valor e botões aparecem sem rolar a tela', async ({ page }) => {
    await page.goto('/')
    const hero = page.locator('#inicio')

    for (const element of [
      page.getByRole('banner').getByText('Jessica Lima'),
      page.getByRole('heading', { level: 1, name: headline }),
      hero.getByRole('link', { name: /baixar currículo/i }),
      hero.getByRole('link', { name: /linkedin/i }),
    ]) {
      await expect(element).toBeInViewport({ ratio: 1 })
    }
  })
})

test('a foto do hero carrega (US03)', async ({ page }) => {
  await page.goto('/')

  const photo = page.getByRole('img', { name: 'Foto de Jessica Lima' })
  await expect(photo).toBeVisible()
  await expect(photo).toHaveJSProperty('complete', true)
  await expect(photo).not.toHaveJSProperty('naturalWidth', 0)
})

test('o currículo é baixado com 1 clique a partir do topo (US04)', async ({ page }) => {
  await page.goto('/')

  const downloadPromise = page.waitForEvent('download')
  await page.locator('#inicio').getByRole('link', { name: /baixar currículo/i }).click()
  const download = await downloadPromise

  expect(download.suggestedFilename()).toBe('Jessica_Lima_Product_Owner.pdf')
  expect(await download.failure()).toBeNull()
})

test('o primeiro Tab mostra o atalho "Pular para o conteúdo" (US12)', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')

  const skipLink = page.getByRole('link', { name: 'Pular para o conteúdo' })
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeInViewport()
})

test.describe('menu no celular (US10)', () => {
  test.use({ viewport: { width: 360, height: 740 } })

  test('abre, leva à seção escolhida e fecha', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Principal' })
    await expect(nav.getByRole('link', { name: 'Cases' })).toBeHidden()

    await nav.getByRole('button', { name: 'Abrir menu' }).click()
    await nav.getByRole('link', { name: 'Cases' }).click()

    await expect(page.getByRole('heading', { name: 'Cases', exact: true })).toBeInViewport()
    await expect(nav.getByRole('link', { name: 'Cases' })).toBeHidden()
  })

  test('fecha com Esc', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Principal' })

    await nav.getByRole('button', { name: 'Abrir menu' }).click()
    await expect(nav.getByRole('link', { name: 'Trajetória' })).toBeVisible()
    await page.keyboard.press('Escape')

    await expect(nav.getByRole('link', { name: 'Trajetória' })).toBeHidden()
    await expect(nav.getByRole('button', { name: 'Abrir menu' })).toBeFocused()
  })
})

test.describe('menu no desktop (US10)', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('os links ficam visíveis e levam até a seção', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Principal' })
    await expect(nav.getByRole('button', { name: 'Abrir menu' })).toBeHidden()

    await nav.getByRole('link', { name: 'Trajetória' }).click()
    await expect(page.getByRole('heading', { name: 'Do varejo ao produto digital' })).toBeInViewport()
  })
})

test('a página tem prévia de compartilhamento com imagem (US11)', async ({ page, request }) => {
  await page.goto('/')

  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Jessica Lima · PO técnica · AI Builder')
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /Product Owner/)
  const image = await page.locator('meta[property="og:image"]').getAttribute('content')
  expect(image).toMatch(/\/og-image\.png$/)

  const response = await request.get('/og-image.png')
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('image/png')
})

test('a home não tem violações de acessibilidade (WCAG 2.1 AA)', async ({ page }) => {
  await page.goto('/')

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze()

  expect(results.violations).toEqual([])
})

test.describe('modo escuro', () => {
  test.use({ colorScheme: 'dark' })

  test('segue a preferência do sistema e não tem violações de acessibilidade', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(results.violations).toEqual([])
  })

  test('a escolha manual vale mais que o sistema e continua depois de recarregar', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Ativar modo claro' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  })
})

test.describe('foco e movimento', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('voltando com Shift+Tab, o item focado nunca fica escondido sob o topo (WCAG 2.4.11)', async ({ page }) => {
    // Rolagem instantânea: com a suave, a medição pegaria o item ainda no meio do caminho.
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.keyboard.press('End')
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press('Shift+Tab')
      // Espera a rolagem do navegador assentar (mesma posição em dois quadros seguidos) antes de medir.
      await page.waitForFunction(
        `new Promise((resolve) => {
          const top = () => document.activeElement.getBoundingClientRect().top
          const first = top()
          requestAnimationFrame(() => requestAnimationFrame(() => resolve(top() === first)))
        })`,
        undefined,
        { timeout: 3000, polling: 50 },
      )
      const hidden = await page.evaluate(`(() => {
        const el = document.activeElement
        if (!el || el === document.body || el.closest('.header') || el.classList.contains('skip-link')) return false
        const header = document.querySelector('.header').getBoundingClientRect().bottom
        return el.getBoundingClientRect().bottom <= header
      })()`)
      expect(hidden).toBe(false)
    }
  })

  test('nada se move sozinho na página (WCAG 2.2.2)', async ({ page }) => {
    await page.goto('/')
    const running: string[] = await page.evaluate(
      `document.getAnimations().filter((a) => a.playState === 'running' && a.effect && a.effect.getTiming().iterations === Infinity).map((a) => a.animationName || 'animação')`,
    )
    expect(running).toEqual([])
  })
})

test.describe('interações', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('a galeria troca de tela, amplia e fecha com Esc devolvendo o foco', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Pausar esteira' }).click()
    await page.getByRole('button', { name: /ver o case\s*crm pro/i }).click()
    const caseDialog = page.getByRole('dialog', { name: 'CRM Pro' })
    await expect(caseDialog).toBeVisible()
    const tabs = caseDialog.getByRole('tablist', { name: 'Telas do CRM Pro' })
    await tabs.getByRole('tab', { name: 'Painel' }).click()
    await expect(tabs.getByRole('tab', { name: 'Painel' })).toHaveAttribute('aria-selected', 'true')

    const zoom = page.getByRole('button', { name: /ampliar a tela painel do crm pro/i })
    await zoom.click()
    const dialog = page.getByRole('dialog', { name: 'Painel, CRM Pro' })
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(zoom).toBeFocused()
  })

  test('o menu marca a seção que está sendo lida', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.locator('#como-trabalho').scrollIntoViewIfNeeded()
    await page.evaluate(`window.scrollBy(0, 200)`)
    const nav = page.getByRole('navigation', { name: 'Principal' })
    await expect(nav.getByRole('link', { name: 'Como eu trabalho' })).toHaveAttribute('aria-current', 'true')

    await page.evaluate(`window.scrollTo(0, 0)`)
    await expect(nav.locator('[aria-current="true"]')).toHaveCount(0)
  })
})

test.describe('celular', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('a barra do currículo aparece depois do topo e some no contato', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const bar = page.locator('.cv-bar')
    await expect(bar).toHaveCount(0)

    await page.locator('#cases').scrollIntoViewIfNeeded()
    await expect(bar.getByRole('link', { name: /baixar currículo/i })).toBeVisible()

    await page.locator('#contato').scrollIntoViewIfNeeded()
    await expect(bar).toHaveCount(0)
  })

  test('as etapas do método mostram a descrição só quando abertas', async ({ page }) => {
    await page.goto('/')
    const step = page.getByRole('button', { name: 'Teste' })
    const description = page.getByText('Valido contra os critérios e faço testes de regressão')
    await expect(description).toBeHidden()
    await step.click()
    await expect(description).toBeVisible()
  })

})

test.describe('esteira de cases', () => {
  test.use({ viewport: { width: 1280, height: 800 } })

  test('anda sozinha, para no botão e dá para arrastar com o mouse', async ({ page }) => {
    await page.goto('/')
    const belt = page.getByRole('region', { name: /esteira de cases/i })
    await belt.scrollIntoViewIfNeeded()
    await page.mouse.move(5, 5)

    const left = () => belt.evaluate((element) => element.scrollLeft)
    const start = await left()
    await page.waitForTimeout(1200)
    expect(await left()).toBeGreaterThan(start)

    await page.getByRole('button', { name: 'Pausar esteira' }).click()
    await page.mouse.move(5, 5)
    const paused = await left()
    await page.waitForTimeout(800)
    expect(await left()).toBe(paused)

    const box = (await belt.boundingBox())!
    await page.mouse.move(box.x + 700, box.y + 150)
    await page.mouse.down()
    await page.mouse.move(box.x + 300, box.y + 150, { steps: 8 })
    await page.mouse.up()
    expect(await left()).toBeGreaterThan(paused + 200)
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })

  test('cada card abre o case numa janela que fecha com Esc', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Pausar esteira' }).click()
    const open = page.getByRole('button', { name: /ver o case\s*monitoramento dos atendimentos/i })
    await open.click()
    const dialog = page.getByRole('dialog', { name: 'Monitoramento dos atendimentos' })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('Meu papel')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(open).toBeFocused()
  })
})

