import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TechNews from "./TechNews";

const { mockUseGetTechNewsQuery, mockUseGetTechNewsCategoriesQuery } =
  vi.hoisted(() => ({
    mockUseGetTechNewsQuery: vi.fn(),
    mockUseGetTechNewsCategoriesQuery: vi.fn(),
  }));

vi.mock("../../services/api", () => ({
  useGetTechNewsQuery: mockUseGetTechNewsQuery,
  useGetTechNewsCategoriesQuery: mockUseGetTechNewsCategoriesQuery,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <TechNews />
    </MemoryRouter>
  );
}

describe("TechNews", () => {
  beforeEach(() => {
    mockUseGetTechNewsQuery.mockReset();
    mockUseGetTechNewsCategoriesQuery.mockReset();
    mockUseGetTechNewsCategoriesQuery.mockReturnValue({
      data: ["All", "Cloud"],
      isLoading: false,
    });
  });

  it("renders the page heading and skeletons while loading", () => {
    mockUseGetTechNewsQuery.mockReturnValue({
      data: undefined,
      isLoading: true,
      isFetching: true,
      isError: false,
      refetch: vi.fn(),
    });

    renderPage();

    expect(
      screen.getByRole("heading", { level: 1, name: /tech news/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("status", { name: /loading articles/i })
    ).toBeInTheDocument();
  });

  it("renders live news items", () => {
    mockUseGetTechNewsQuery.mockReturnValue({
      data: {
        items: [
          {
            id: "n1",
            title: "Cloud Updates",
            category: "Cloud",
            description: "Latest cloud news",
            date: "Jan 15, 2026",
            image: "/blog/01-future-smart-cities.webp",
          },
        ],
        categories: ["All", "Cloud"],
        pagination: { page: 1, limit: 6, total: 1, totalPages: 1 },
      },
      isLoading: false,
      isFetching: false,
      isError: false,
      refetch: vi.fn(),
    });

    renderPage();

    expect(screen.getByText("Cloud Updates")).toBeInTheDocument();
  });
});
