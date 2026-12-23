import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, test, vi } from 'vitest'
import { existsSync } from 'node:fs'
import App from './App'

beforeEach(() => {
  vi.stubGlobal('ResizeObserver', undefined)
  HTMLDialogElement.prototype.showModal = function () { this.open = true }
  HTMLDialogElement.prototype.close = function () { this.open = false }
})

describe('California field guide', () => {
  test('presents the guide in reading order with direct chapter links', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Nick Perez')
    expect(screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent)).toEqual([
      'Keeping a county connected', 'Experience', 'What I work with', 'Selected projects', 'Get in touch.',
    ])
    expect(screen.getByRole('link', {name:'Selected projects'})).toHaveAttribute('href', '#work')
    expect(screen.getByText('Sept 2022 – Present')).toBeVisible()
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(link => {
      expect(document.getElementById(link.hash.slice(1))).toBeTruthy()
    })
  })

  test('closes mobile navigation with Escape and restores focus', async () => {
    const user = userEvent.setup()
    render(<App />)
    const toggle = screen.getByRole('button', {name:'Open menu'})
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded','true')
    await user.tab()
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded','false')
    expect(toggle).toHaveFocus()
  })

  test('reveals the full story, IT responsibilities and previous employers', async () => {
    const user = userEvent.setup()
    render(<App />)
    const story = screen.getByText(/The servers and files there became unreachable/)
    expect(story).not.toBeVisible()
    await user.click(screen.getByText('Read the story'))
    expect(story).toBeVisible()
    await user.click(screen.getByText('IT Department Specialist'))
    expect(screen.getByText(/Configure Netsmart Avatar/)).toBeVisible()
    await user.click(screen.getByText('Earlier roles'))
    expect(screen.getByText('SBM Management Services')).toBeVisible()
  })

  test('opens each project with its real media and repository', async () => {
    const user = userEvent.setup()
    render(<App />)
    for (const [name,media,repo] of [
      ['MacTrace','/mactrace-dashboard.png','MacTrace'],
      ['SIEM Home Lab','/siem-kibana-dashboard.png','siem-home-lab'],
      ['OrbitLab','/media/orbitlab-demo.mp4','OrbitLab'],
    ]) {
      await user.click(screen.getByRole('button', {name:'Open '+name+' preview'}))
      const dialog = screen.getByRole('dialog',{name})
      expect(dialog.querySelector('img, video')).toHaveAttribute('src',media)
      expect(existsSync('public'+media)).toBe(true)
      expect(within(dialog).getByRole('link')).toHaveAttribute('href','https://github.com/nicktperez/'+repo)
      await user.click(screen.getByRole('button',{name:'Close preview'}))
      expect(screen.queryByRole('dialog')).toBeNull()
    }
    await user.click(screen.getByText('More experiments'))
    expect(screen.getByRole('link', { name: /AI Resume Tailor/i })).toHaveAttribute('href', 'https://github.com/nicktperez/AI-Resume-Builder')
  })

  test('references local artwork and working résumé paths', () => {
    render(<App />)
    document.querySelectorAll('img, source, a[href^="/"]').forEach(el => {
      const url = el.getAttribute('src') ?? el.getAttribute('srcset') ?? el.getAttribute('href')
      expect(existsSync('public'+url), url ?? '').toBe(true)
    })
  })

  test('copies the contact address and offers a manual fallback on failure', async () => {
    const user = userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button',{name:'Copy email address'})
    await user.click(button)
    expect(await navigator.clipboard.readText()).toBe('nicktperez@gmail.com')
    vi.spyOn(navigator.clipboard,'writeText').mockRejectedValueOnce(new Error('Unavailable'))
    await user.click(button)
    expect(screen.getByLabelText('Select the address to copy it')).toHaveValue('nicktperez@gmail.com')
  })
})
