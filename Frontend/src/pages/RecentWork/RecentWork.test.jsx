import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RecentWork from "./RecentWork";

const { mockUseGetRecentWorkQuery, mockUseGetRecentWorkCategoriesQuery } =
  vi.hoisted(() => ({
    mockUseGetRecentWorkQuery: vi.fn(),
    mockUseGetRecentWorkCategoriesQuery: vi.fn(),
  }));

vi.mock("../../services/api", () => ({
  useGetRecentWorkQuery: mockUseGetRecentWorkQuery,
  useGetRecentWorkCategoriesQuery: mockUseGetRecentWorkCategoriesQuery,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <RecentWork />
    </MemoryRouter>
  );
}

describe("RecentWork", () => {
  beforeEach(() => {
    mockUseGetRecentWorkQuery.mockReset();
    mockUseGetRecentWorkCategoriesQuery.mockReset();
    mockUseGetRecentWorkCategoriesQuery.mockReturnValue({
      data: ["All", "Software", "Event Management"],
      isLoading: false,
    });
  });

  it("shows the project skeleton while loading", () => {
    mockUseGetRecentWorkQuery.mockReturnValue({
      data: [],
      isLoading: true,
      isError: false,
      refetch: vi.fn(),
    });

    renderPage();

    expect(
      screen.getByRole("status", { name: /loading projects/i })
    ).toBeInTheDocument();
  });

  it("renders projects and drops unsafe external links", () => {
    mockUseGetRecentWorkQuery.mockReturnValue({
      data: [
        {
          id: "1",
          title: "Project One",
          category: "Software",
          image: "/team/team-lounge.webp",
          liveUrl: "javascript:alert(1)",
        },
      ],
      isLoading: false,
      isError: false,
      refetch: vi.fn(),
    });

    renderPage();

    expect(screen.getByText("Project One")).toBeInTheDocument();
    expect(screen.queryByText(/view live project/i)).not.toBeInTheDocument();
  });

  it("filters projects by category and opens the case study modal", () => {
    mockUseGetRecentWorkQuery.mockReturnValue({
      data: [
        {
          id: "1",
          title: "ERP Platform",
          category: "Software",
          excerpt: "Custom ERP build",
          descriptionHtml: "<p>Full case study for ERP Platform.</p><script>alert(1)</script>",
          image: "/team/team-lounge.webp",
          liveUrl: "https://example.com",
          date: "Sep 10, 2026",
        },
        {
          id: "2",
          title: "Highlight Event",
          category: "Event Management",
          excerpt: "Event website",
          descriptionHtml: "<p>Event site details.</p>",
          image: "/team/designer-working.webp",
          liveUrl: "https://highlightenterprises.in",
          date: "Sep 10, 2026",
        },
      ],
      isLoading: false,
      isError: false,
      refetch: vi.fn(),
    });

    renderPage();

    fireEvent.click(screen.getByRole("button", { name: "Event Management" }));
    expect(screen.queryByText("ERP Platform")).not.toBeInTheDocument();
    expect(screen.getByText("Highlight Event")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "View Details" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText("Event site details.")).toBeInTheDocument();
  });

  it("shows an error banner when the API fails", () => {
    mockUseGetRecentWorkQuery.mockReturnValue({
      data: [],
      isLoading: false,
      isError: true,
      refetch: vi.fn(),
    });

    renderPage();

    expect(
      screen.getByText(/unable to load recent projects/i)
    ).toBeInTheDocument();
  });
});
