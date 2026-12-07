import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RecentWork from "./RecentWork";

const { mockUseGetRecentWorkQuery } = vi.hoisted(() => ({
  mockUseGetRecentWorkQuery: vi.fn(),
}));

vi.mock("../../services/api", () => ({
  useGetRecentWorkQuery: mockUseGetRecentWorkQuery,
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
