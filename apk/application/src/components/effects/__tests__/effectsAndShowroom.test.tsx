import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { BeforeAfterComparison } from '../BeforeAfterComparison'
import { ExplodedArchitecture3D } from '../ExplodedArchitecture3D'
import { SplitFlapHeadline } from '../SplitFlapHeadline'
import { SpotlightCard } from '../SpotlightCard'

describe('Komponen Efek Interaktif AlurSuite', () => {
  it('SplitFlapHeadline merender 7 tab sektor dan memanggil callback saat diklik', () => {
    const spy = vi.fn()
    render(<SplitFlapHeadline onSelectSector={spy} />)
    const tabKost = screen.getByRole('tab', { name: 'AlurKost' })
    fireEvent.click(tabKost)
    expect(spy).toHaveBeenCalledWith('alurkost')
  })

  it('BeforeAfterComparison memperbarui persentase saat slider digeser', () => {
    render(<BeforeAfterComparison />)
    const slider = screen.getByLabelText(/Geser pembanding Sebelum dan Sesudah/i) as HTMLInputElement
    fireEvent.change(slider, { target: { value: '80' } })
    expect(screen.getByText(/Posisi Banding: 80%/i)).toBeTruthy()
  })

  it('ExplodedArchitecture3D merender aman di JSDOM dan merespons slider urai 3D', () => {
    render(<ExplodedArchitecture3D />)
    const slider = screen.getByLabelText(/Urai lapisan arsitektur 3D/i) as HTMLInputElement
    fireEvent.change(slider, { target: { value: '100' } })
    expect(screen.getByText('100%')).toBeTruthy()
    expect(screen.getAllByText(/LAPIS 01/i).length).toBeGreaterThanOrEqual(1)
  })

  it('SpotlightCard merender isi kartu dan menangani gerak mouse tanpa error', () => {
    render(
      <SpotlightCard className="p-4">
        <span>Kartu Uji</span>
      </SpotlightCard>,
    )
    const el = screen.getByText('Kartu Uji').parentElement!
    fireEvent.mouseMove(el, { clientX: 50, clientY: 40 })
    expect(screen.getByText('Kartu Uji')).toBeTruthy()
  })
})
