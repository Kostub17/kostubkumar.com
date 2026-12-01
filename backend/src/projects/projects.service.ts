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
      image: '/images/sandcastle.png',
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
      image: 'https://th.bing.com/th/id/OIP.H9RxRvU6xTEPMQ_50mdDwAHaDz?w=302&h=180&c=7&r=0&o=5&pid=1.7',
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
      image: 'https://th.bing.com/th/id/OIP.2NpSynERZSog2R26jd4tigHaLw?w=115&h=180&c=7&r=0&o=5&pid=1.7',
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
      image: '/images/kostubkumar-site.png',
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
      image: 'https://th.bing.com/th/id/OIP.oh1wppPYOyPgh8MHYpDWRwHaHa?w=219&h=219&c=7&r=0&o=5&pid=1.7',
      github: 'https://github.com/Kostub17/Heart-Disease-Predictor',
      demo: null,
      highlights: [
        'Linear Regression Model',
        'KNN Classification Model',
        '91% Accuracy',
      ],
    },
    {
      title: 'Pricing Comodities Model',
      categories: ['Quantitative Research', 'Finance'],
      description:
        'A model that predicts the future price of commodities based on historical price data, market trends, and economic indicators. The model uses the cost of carry model, black-scholes model and monte carlo simulations to generate price predictions with a high degree of accuracy.',
      technologies: ['Python', 'Cost-of-Carry Model', 'Black-Scholes Model', 'Monte Carlo Simulations'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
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