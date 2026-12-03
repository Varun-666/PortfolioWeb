import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';
import portfolioJson from '../data/portfolio.json';

describe('Portfolio Application Integration', () => {
  it('renders CV identity, qualifications, and external links from portfolio.json', () => {
    render(<App />);
    expect(screen.getAllByText(portfolioJson.profile.name).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/9\.12 \/ 10/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/The Byke Hospitality Ltd\./).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /GitHub Profile/i })).toHaveAttribute(
      'href',
      portfolioJson.profile.githubUrl
    );
    expect(screen.getByRole('link', { name: /Resume PDF/i })).toHaveAttribute(
      'href',
      portfolioJson.profile.cvPath
    );
    expect(screen.getByRole('link', { name: /Co-Founder & Core Developer/i })).toHaveAttribute(
      'href',
      'https://github.com/Moon-Ecosystem'
    );
    expect(screen.getByRole('link', { name: /Member & Former Graphics Team Lead/i })).toHaveAttribute(
      'href',
      'https://github.com/tcet-opensource'
    );
  });

  it('does not expose any public content-editing controls to visitors', () => {
    render(<App />);
    expect(screen.queryByRole('button', { name: /Edit Content/i })).not.toBeInTheDocument();
    expect(screen.queryByText(/Real-Time Content Studio/i)).not.toBeInTheDocument();
  });

  it('filters projects by category and opens the architecture modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    const fullStackTab = screen.getByRole('tab', { name: 'Full-Stack' });
    await user.click(fullStackTab);

    expect(
      screen.getByText(/Web Audit Tool — Next\.js Multi-Module Site Scanner/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/ADR Prediction — Hotel Average Daily Rate ML System/i)
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Inspect Architecture/i }));
    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getByText(/Web Audit Tool — Next\.js Multi-Module Site Scanner/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Close project details/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('updates interactive ML demos in real time across all 3 models', async () => {
    const user = userEvent.setup();
    render(<App />);

    const initialAdr = screen.getByTestId('adr-predicted-value').textContent;
    await user.click(screen.getByRole('button', { name: /Off-Peak Preset/i }));
    const offPeakAdr = screen.getByTestId('adr-predicted-value').textContent;
    expect(offPeakAdr).not.toBe(initialAdr);

    await user.click(screen.getByRole('tab', { name: /Semantic Movie RAG/i }));
    const ragInput = screen.getByLabelText(/Semantic Prompt/i);
    await user.clear(ragInput);
    await user.type(ragInput, 'detective mystery comedy');
    const ragList = screen.getByTestId('rag-results-list');
    expect(within(ragList).getByText(/Knives Out/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Moon Hinglish NLP/i }));
    expect(screen.getByTestId('nlp-mode-label')).toHaveTextContent('Hinglish Code-Mixed');
    await user.click(screen.getByRole('button', { name: /^hai\s+Hinglish/i }));
    expect(screen.getByLabelText(/Compose Input Stream/i)).toHaveValue('kal meeting hai ');
  });

  it('filters technical blog posts and opens reader modal', async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByLabelText(/Search blog articles/i);
    await user.type(searchInput, 'Hinglish');

    expect(
      screen.getByText(/On-Device Hinglish Next-Word Prediction in Pure Kotlin/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Feature Engineering for Hotel ADR/i)
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Read Article/i }));
    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getByText(/Handling Code-Mixed English and Hinglish Vocabularies/i)
    ).toBeInTheDocument();
  });

  it('validates portfolio.json structure so repository updates stay schema-safe', () => {
    expect(portfolioJson.profile.email).toBeTruthy();
    expect(portfolioJson.kpis.length).toBe(4);
    expect(portfolioJson.projects.length).toBeGreaterThan(0);
    expect(portfolioJson.blogPosts.length).toBeGreaterThan(0);
    expect(portfolioJson.experiences.length).toBeGreaterThan(0);
    expect(portfolioJson.education.length).toBeGreaterThan(0);
    expect(portfolioJson.skillGroups.length).toBeGreaterThan(0);
  });
});
