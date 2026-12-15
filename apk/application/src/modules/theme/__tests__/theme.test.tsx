import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { THEME_STORAGE_KEY, ThemeProvider, useTheme } from '../ThemeProvider'

function Probe() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div>
      <span data-testid="mode">{theme}</span>
      <button type="button" onClick={toggleTheme}>
        Switch
      </button>
    </div>
  )
}

describe('ThemeProvider Dual Mode AlurSuite', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.classList.remove('dark')
    let meta = document.querySelector('meta[name="theme-color"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'theme-color')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', '#F6F5F1')
  })

  it('memulai dengan mode terang (#F6F5F1) lalu beralih ke gelap (#0A0C10) dan kembali', () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    )

    expect(screen.getByTestId('mode').textContent).toBe('light')
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#F6F5F1')

    fireEvent.click(screen.getByText('Switch'))
    expect(screen.getByTestId('mode').textContent).toBe('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe('#0A0C10')

    fireEvent.click(screen.getByText('Switch'))
    expect(screen.getByTestId('mode').textContent).toBe('light')
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})
