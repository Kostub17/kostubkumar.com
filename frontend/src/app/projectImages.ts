const projectImages: Record<string, string> = {
  Sandcastle: '/projects/sandcastle.svg',
  'Pairs Trading Algorithm': '/projects/pairs-trading.svg',
  'Semantic Contract Differentiation Tool': '/projects/contract-diff.svg',
  'kostubkumar.com': '/projects/kostubkumar-site.svg',
  'Health Disease Detection System': '/projects/heart-disease.svg',
  'Pricing Comodities Model': '/projects/commodities-pricing.svg',
};

export function getProjectImage(title: string, fallbackImage: string): string {
  return projectImages[title] ?? fallbackImage;
}
