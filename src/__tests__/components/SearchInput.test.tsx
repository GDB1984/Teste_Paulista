import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchInput from "@/components/ui/SearchInput";

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

describe("SearchInput", () => {
  beforeEach(() => {
    mockPush.mockClear();
  });

  it("renders the search input with default placeholder", () => {
    render(<SearchInput />);
    const input = screen.getByRole("textbox", { name: /campo de busca/i });
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute(
      "placeholder",
      "Buscar músicas, artistas, álbuns...",
    );
  });

  it("renders with a custom placeholder", () => {
    render(<SearchInput placeholder="Buscar artistas..." />);
    const input = screen.getByRole("textbox", { name: /campo de busca/i });
    expect(input).toHaveAttribute("placeholder", "Buscar artistas...");
  });

  it("renders with a default value", () => {
    render(<SearchInput defaultValue="Xamã" />);
    const input = screen.getByRole("textbox", { name: /campo de busca/i });
    expect(input).toHaveValue("Xamã");
  });

  it("navigates to search page on form submit", async () => {
    const user = userEvent.setup();
    render(<SearchInput />);

    const input = screen.getByRole("textbox", { name: /campo de busca/i });
    await user.type(input, "funk{enter}");

    expect(mockPush).toHaveBeenCalledWith("/search?q=funk");
  });

  it("does not navigate when input is empty", async () => {
    const user = userEvent.setup();
    render(<SearchInput />);

    const input = screen.getByRole("textbox", { name: /campo de busca/i });
    await user.click(input);
    await user.keyboard("{enter}");

    expect(mockPush).not.toHaveBeenCalled();
  });

  it("shows clear button when input has value", async () => {
    const user = userEvent.setup();
    render(<SearchInput />);

    expect(
      screen.queryByRole("button", { name: /limpar busca/i }),
    ).not.toBeInTheDocument();

    const input = screen.getByRole("textbox", { name: /campo de busca/i });
    await user.type(input, "trap");

    expect(
      screen.getByRole("button", { name: /limpar busca/i }),
    ).toBeInTheDocument();
  });

  it("clears input when clear button is clicked", async () => {
    const user = userEvent.setup();
    render(<SearchInput defaultValue="indie" />);

    const clearBtn = screen.getByRole("button", { name: /limpar busca/i });
    await user.click(clearBtn);

    const input = screen.getByRole("textbox", { name: /campo de busca/i });
    expect(input).toHaveValue("");
  });

  it("has the search role on the form", () => {
    render(<SearchInput />);
    expect(screen.getByRole("search")).toBeInTheDocument();
  });
});
