import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PwaInstallButton } from '../PwaInstallButton'

describe('PwaInstallButton AlurSuite', () => {
  it('merender tombol instalasi dan membuka panduan manual HP/Laptop', () => {
    render(<PwaInstallButton />)
    const btn = screen.getByRole('button', { name: /Instal Aplikasi/i })
    expect(btn).toBeTruthy()
    fireEvent.click(btn)
    expect(screen.getByRole('dialog', { name: /Cara Pasang AlurSuite/i })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: /Tutup panduan instalasi/i }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
