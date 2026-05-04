import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import GenreFilter from "@/components/ui/GenreFilter";
import { GENRE_LABELS } from "@/types";

describe("GenreFilter", () => {
  const mockOnSelect = jest.fn();

  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it("renders all genre buttons plus 'Todos'", () => {
    render(<GenreFilter selected={null} onSelect={mockOnSelect} />);

    expect(screen.getByText("Todos")).toBeInTheDocument();
    Object.values(GENRE_LABELS).forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it("calls onSelect with genre when a genre button is clicked", async () => {
    const user = userEvent.setup();
    render(<GenreFilter selected={null} onSelect={mockOnSelect} />);

    await user.click(screen.getByText("Funk"));
    expect(mockOnSelect).toHaveBeenCalledWith("funk");
  });

  it("calls onSelect with null when 'Todos' is clicked", async () => {
    const user = userEvent.setup();
    render(<GenreFilter selected="funk" onSelect={mockOnSelect} />);

    await user.click(screen.getByText("Todos"));
    expect(mockOnSelect).toHaveBeenCalledWith(null);
  });

  it("deselects genre when the same genre is clicked again", async () => {
    const user = userEvent.setup();
    render(<GenreFilter selected="trap" onSelect={mockOnSelect} />);

    await user.click(screen.getByText("Trap BR"));
    expect(mockOnSelect).toHaveBeenCalledWith(null);
  });

  it("has correct aria label on the container", () => {
    render(<GenreFilter selected={null} onSelect={mockOnSelect} />);
    expect(
      screen.getByRole("group", { name: /filtrar por gênero/i }),
    ).toBeInTheDocument();
  });
});
