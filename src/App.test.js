import {render, screen, waitFor, within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter} from 'react-router-dom';
import App from './App';
import {ColorModeProvider} from './ColorMode';
import {filterProducts} from './pages/Products';
import {validate} from './pages/Contact';
import {formatPrice, products} from './products';
import {mailtoLink} from './contact';

const renderAt = (path) => render(
  <MemoryRouter initialEntries={[path]}>
    <ColorModeProvider>
      <App/>
    </ColorModeProvider>
  </MemoryRouter>
);

const productLinks = () => screen.getAllByRole('link').filter((link) => /^\/products\/.+/.test(link.getAttribute('href')));

describe('navigation', () => {
  test('home page renders hero and links to all three pages', () => {
    renderAt('/');
    expect(screen.getByRole('heading', {level: 1})).toHaveTextContent(/beauty essentials/i);
    const nav = screen.getAllByRole('navigation')[0];
    ['Home', 'Products', 'Contact'].forEach((label) => expect(within(nav).getByRole('link', {name: label})).toBeInTheDocument());
  });

  test('navigates from the header to the products page', async () => {
    renderAt('/');
    await userEvent.click(within(screen.getAllByRole('navigation')[0]).getByRole('link', {name: 'Products'}));
    expect(await screen.findByRole('heading', {level: 1, name: /our products/i})).toBeInTheDocument();
  });

  test('unknown routes redirect home', async () => {
    renderAt('/does-not-exist');
    expect(await screen.findByRole('heading', {level: 1, name: /beauty essentials/i})).toBeInTheDocument();
  });
});

describe('products page', () => {
  test('lists every product', () => {
    renderAt('/products');
    expect(screen.getByText(`${products.length} products`)).toBeInTheDocument();
    expect(productLinks()).toHaveLength(products.length);
  });

  test('filters by name, case-insensitively', async () => {
    renderAt('/products');
    await userEvent.type(screen.getByRole('textbox', {name: /search products by name/i}), 'COLLE');
    expect(await screen.findByText('3 products')).toBeInTheDocument();
    await waitFor(() => expect(productLinks()).toHaveLength(3));
  });

  test('shows an empty state and can clear the filters', async () => {
    renderAt('/products?q=nothing-matches');
    expect(screen.getByText(/no products match your search/i)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', {name: /clear filters/i}));
    expect(await screen.findByText(`${products.length} products`)).toBeInTheDocument();
  });

  test('reads the category filter from the URL', () => {
    renderAt('/products?category=Tools');
    expect(screen.getByText('2 products')).toBeInTheDocument();
  });
});

describe('filterProducts', () => {
  test('matches names ignoring case and accents', () => {
    expect(filterProducts(products, {query: '  CHÂTAIN '}).map((p) => p.slug)).toEqual(['teinture-cils-et-sourcils-chatain-clair']);
  });

  test('combines category and sort', () => {
    const prices = filterProducts(products, {category: 'Nails', sort: 'price-asc'}).map((p) => p.price);
    expect(prices).toEqual([10, 14, 14, 20, 28, 32]);
  });

  test('does not mutate the source list', () => {
    const before = products.map((p) => p.slug);
    filterProducts(products, {sort: 'price-desc'});
    expect(products.map((p) => p.slug)).toEqual(before);
  });
});

describe('product detail page', () => {
  const product = products[3];

  test('shows name, price, description and an order link', () => {
    renderAt(`/products/${product.slug}`);
    expect(screen.getByRole('heading', {level: 1})).toHaveTextContent(product.name);
    expect(screen.getAllByText(formatPrice(product.price)).length).toBeGreaterThan(0);
    expect(screen.getByText(product.description.split('\n')[0])).toBeInTheDocument();
    const order = screen.getByRole('link', {name: /order by email/i});
    expect(order.getAttribute('href')).toMatch(/^mailto:office@inabisvla\.com\?subject=Order%20request/);
  });

  test('shows related products from the same category', () => {
    renderAt(`/products/${product.slug}`);
    expect(screen.getByRole('heading', {name: `More in ${product.category}`})).toBeInTheDocument();
  });

  test('redirects unknown products to the list', async () => {
    renderAt('/products/unknown');
    expect(await screen.findByRole('heading', {level: 1, name: /our products/i})).toBeInTheDocument();
  });
});

describe('contact page', () => {
  test('validates required fields', async () => {
    renderAt('/contact');
    await userEvent.click(screen.getByRole('button', {name: /send message/i}));
    expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();
  });

  test('validate accepts a complete form', () => {
    expect(validate({name: 'Ana', email: 'ana@example.com', topic: 'x', message: 'Hello, I need help.'})).toEqual({});
  });

  test('mailtoLink encodes subject and body', () => {
    expect(mailtoLink({subject: 'Hi there', body: 'a&b'})).toBe('mailto:office@inabisvla.com?subject=Hi%20there&body=a%26b');
    expect(mailtoLink()).toBe('mailto:office@inabisvla.com');
  });
});

describe('color mode', () => {
  test('toggles between light and dark and remembers the choice', async () => {
    renderAt('/');
    await userEvent.click(screen.getByRole('button', {name: /switch to dark mode/i}));
    expect(await screen.findByRole('button', {name: /switch to light mode/i})).toBeInTheDocument();
    expect(window.localStorage.getItem('inabis-color-mode')).toBe('dark');
  });
});
