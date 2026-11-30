import Link from "next/link"
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"
import { SafeMoveBrand } from "./SafeMoveBrand"

describe("SafeMoveBrand", () => {
  afterEach(cleanup)

  it.each([20, 24, 32, 36] as const)(
    "renders /logo.png with decorative alt and %spx sizes",
    (iconSize) => {
      const { container } = render(<SafeMoveBrand iconSize={iconSize} />)
      const image = container.querySelector("img")

      expect(image).not.toBeNull()
      expect(image).toHaveAttribute("alt", "")
      expect(image).toHaveAttribute("width", String(iconSize))
      expect(image).toHaveAttribute("height", String(iconSize))
      expect(image).toHaveAttribute("sizes", `${iconSize}px`)
      expect(image?.getAttribute("src")).toContain("logo.png")
    },
  )

  it("renders the two-tone SafeMove wordmark in default and inverse tones", () => {
    const { rerender } = render(<SafeMoveBrand />)

    const safeDefault = screen.getByText("Safe")
    const moveDefault = screen.getByText("Move")
    expect(safeDefault).toHaveClass("text-[var(--sm-ink)]")
    expect(moveDefault).toHaveClass("text-[var(--sm-brand)]")

    rerender(<SafeMoveBrand tone="inverse" />)

    const safeInverse = screen.getByText("Safe")
    const moveInverse = screen.getByText("Move")
    expect(safeInverse).toHaveClass("text-[var(--sm-on-brand)]")
    expect(moveInverse).toHaveClass("text-[var(--sm-brand-on-dark)]")
  })

  it("hides the optional tagline from the accessible link name", () => {
    render(
      <Link href="/">
        <SafeMoveBrand showTagline />
      </Link>,
    )

    const link = screen.getByRole("link", { name: "SafeMove" })
    expect(link).toBeVisible()

    const tagline = screen.getByText("Fisioterapia · Nutrição · Personal")
    expect(tagline).toBeVisible()
    expect(tagline).toHaveAttribute("aria-hidden", "true")
  })
})
