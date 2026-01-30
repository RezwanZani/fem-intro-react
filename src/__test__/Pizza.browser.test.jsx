import { render, cleanup } from "@testing-library/react";
import { test, expect, afterEach } from "vitest";
import Pizza from '../Pizza';

afterEach(cleanup);

test("Testing alt text of image", async () => {
    const name = "My Test Pizza";
    const src = "https://picsum.photos/200";
    const screen = render(
        <Pizza name={name} description="Lovely pizza" image={src} />
    )

    const img = await screen.getByRole("img");

    await expect.element(img).toBeInTheDocument();
    await expect.element(img).toHaveAttribute("src", src);
    await expect.element(img).toHaveAttribute("alt", name);
})

test("Show Default image if no image is selected", () => {
    const name = "My Test Pizza";
    const screen = render(
        <Pizza name={name} description="Lovely pizza" />
    )

    const img = screen.getByRole("img");
    expect()
    expect(img.src).not.toBe("");
    expect(img.alt).toBe(name);
})
