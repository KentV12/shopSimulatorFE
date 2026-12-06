import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

const sampleBackendProducts = [
  {
    name: "Potato Chips",
    price: 3,
    category: "Snack",
    imageLink: "https://example.com/chips.jpg",
  },
  {
    name: "Yogurt",
    price: 4,
    category: "Dairy",
    imageLink: "https://example.com/yogurt.jpg",
  },
];

beforeEach(() => {
  localStorage.clear();
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      redirected: false,
      url: "/products",
      headers: { get: () => "application/json" },
      text: () => Promise.resolve(JSON.stringify(sampleBackendProducts)),
    })
  );
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("renders navbar and loads enhanced products from /products", async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getAllByText(/ShopSimulator/i).length).toBeGreaterThan(0);

  await waitFor(() => {
    expect(screen.getByText("Kettle-Cooked Sea Salt Chips")).toBeInTheDocument();
    expect(screen.getByText("Organic Vanilla Greek Yogurt")).toBeInTheDocument();
  });
});

test("filters products by search query", async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  await screen.findByText("Kettle-Cooked Sea Salt Chips");

  const searchInput = screen.getByLabelText(/Search products/i);
  fireEvent.change(searchInput, { target: { value: "yogurt" } });

  expect(screen.queryByText("Kettle-Cooked Sea Salt Chips")).not.toBeInTheDocument();
  expect(screen.getByText("Organic Vanilla Greek Yogurt")).toBeInTheDocument();
});

test("adds item to cart and displays it in the cart drawer", async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  await screen.findByText("Kettle-Cooked Sea Salt Chips");

  const addButtons = screen.getAllByRole("button", { name: /Add/i });
  fireEvent.click(addButtons[0]);

  const cartButton = screen.getByRole("button", { name: /Open shopping cart/i });
  fireEvent.click(cartButton);

  expect(await screen.findByText(/Shopping Cart/i)).toBeInTheDocument();
  expect(screen.getByText("$3.36")).toBeInTheDocument();
});
