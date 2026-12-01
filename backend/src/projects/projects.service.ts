import { Injectable } from '@nestjs/common';

@Injectable()
export class ProjectsService {
  getProjects() {
    return [
    {
      title: 'Sandcastle',
      categories: ['Software'],
      description:
        'A unified internal platform for Sandbox, Northeastern’s student-led software incubator, replacing scattered tools like Notion with one place for docs, wiki pages, and member workflows. I designed the database schemas and am building the backend endpoints, including the Boba Buddies feature that lets any member create and break pairings on their own.',
      technologies: ['TypeScript', 'Next.js', 'Supabase', 'PostgreSQL', 'Vercel'],
      image: '/projects/sandcastle.svg',
      github: null,
      demo: null,
      highlights: [
        'Designed the relational database schemas',
        'Built REST endpoints for member features like Boba Buddies pairings',
        'Consolidates Notion docs and wiki into a single platform',
      ],
    },
    {
      title: 'Pairs Trading Algorithm',
      categories: ['Quantitative Research', 'Finance'],
      description:
        'A quantitative pairs trading analysis tool that evaluates whether XOM and GS are suitable for a mean-reversion strategy using statistical tests including cointegration, ADF, OLS hedge ratio, half-life, and Sharpe ratio backtesting.',
      technologies: ['Python', 'Yahoo Finance', 'Mean Reversion Analysis', 'Quantitative Finance'],
      image: '/projects/pairs-trading.svg',
      github: 'https://github.com/Kostub17/Pair-Trading-Algorithm',
      demo: null,
      highlights: [
        'Pairs Trading Strategy Compatibility',
        'Statistical analysis capabilities ',
        'Backtesting framework',
      ],
    },
    {
      title: 'Semantic Contract Differentiation Tool',
      categories: ['Software', 'ML/AI'],
      description:
        'A tool that automatically identifies substantive legal changes between two contract versions by combining semantic similarity scoring with targeted LLM analysis to flag only the clauses that truly matter.',
      technologies: ['OpenRouter API', 'Streamlit UI', 'LLM Analysis', 'Cosine Similarity', 'Natural Language Processing'],
      image: '/projects/contract-diff.svg',
      github: 'https://github.com/RahulR30/SemanticContractDiff',
      demo: 'https://semanticcontractdiff.streamlit.app/',
      highlights: [
        'Semantic change detection',
        'LLM-powered analysis',
        'User-friendly interface',
      ],
    },
    {
      title: 'kostubkumar.com',
      categories: ['Software'],
      description:
        'My personal portfolio site, built from scratch to showcase my projects, experience, and research interests. It has a React and TypeScript frontend backed by a NestJS API, with a terminal and trading-desk inspired design.',
      technologies: ['TypeScript', 'React', 'NestJS', 'Node.js'],
      image: '/projects/kostubkumar-site.svg',
      github: 'https://github.com/Kostub17/YOUR-REPO-NAME',
      demo: 'https://kostubkumar.com',
      highlights: [
        'Full-stack TypeScript with a React frontend and NestJS backend',
        'Responsive layout that works on desktop and mobile',
        'Modular, data-driven project and skills sections',
      ],
    },
    {
      title: 'Health Disease Detection System',
      categories: ['ML/AI'],
      description:
        'Created 2 ML models to predict the liklihood of heart disease based on patient data. The model is trained on 400,000+ patient records and achieves an accuracy of 91%.',
      technologies: ['Python', 'TensorFlow', 'Pandas', 'Scikit-learn'],
      image: '/projects/heart-disease.svg',
      github: 'https://github.com/Kostub17/Heart-Disease-Predictor',
      demo: null,
      highlights: [
        'Linear Regression Model',
        'KNN Classification Model',
        '91% Accuracy',
      ],
    },
    {
      title: 'PropShare',
      categories: ['Finance'],
      description:
        'A fractional real estate investment platform that converts properties into tradable shares starting at $100, letting everyday investors own a piece of real estate without buying a whole property. Our team developed the business model and pitch, structuring the offering under Regulation A+ so non-accredited investors can participate.',
      technologies: ['Fractional Ownership', 'Regulation A+', 'Financial Modeling', 'Market Analysis'],
      image: '/projects/propshare.svg',
      github: null,
      demo: null,
      highlights: [
        'Real estate shares starting at $100',
        'Regulation A+ structure open to non-accredited investors',
        'Team-built startup pitch and business model',
      ],
    },
    {
      title: 'Pricing Comodities Model',
      categories: ['Quantitative Research', 'Finance'],
      description:
        'A model that predicts the future price of commodities based on historical price data, market trends, and economic indicators. The model uses the cost of carry model, black-scholes model and monte carlo simulations to generate price predictions with a high degree of accuracy.',
      technologies: ['Python', 'Cost-of-Carry Model', 'Black-Scholes Model', 'Monte Carlo Simulations'],
      image: '/projects/commodities-pricing.svg',
      github: 'https://github.com/Kostub17/Pricing-Commodities',
      demo: null,
      highlights: [
        'Real-time price predictions',
        'Historical data analysis',
      ],
    },
  ];
  }
}