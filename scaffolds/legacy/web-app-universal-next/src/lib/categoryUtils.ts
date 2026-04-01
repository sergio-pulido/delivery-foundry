import categoriesData from '@/data/categories.json' assert { type: 'json' };
import { 
  QuestionMarkCircleIcon,
  ShieldCheckIcon,
  ChatBubbleLeftRightIcon,
  UserIcon,
  BuildingOfficeIcon,
  ExclamationTriangleIcon,
  CogIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  ClockIcon,
  StarIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

// Icon mapping
const iconMap = {
  'QuestionMarkCircleIcon': QuestionMarkCircleIcon,
  'ShieldCheckIcon': ShieldCheckIcon,
  'ChatBubbleLeftRightIcon': ChatBubbleLeftRightIcon,
  'UserIcon': UserIcon,
  'BuildingOfficeIcon': BuildingOfficeIcon,
  'ExclamationTriangleIcon': ExclamationTriangleIcon,
  'CogIcon': CogIcon,
  'DocumentTextIcon': DocumentTextIcon,
  'AcademicCapIcon': AcademicCapIcon,
  'ClockIcon': ClockIcon,
  'StarIcon': StarIcon,
  'UserGroupIcon': UserGroupIcon
};

export interface CategoryConfig {
  icon: string;
  color: string;
  bgColor: string;
}

export interface CategoryConfigWithIcon {
  icon: any; // React component
  color: string;
  bgColor: string;
}

// Get category configuration
export function getCategoryConfig(categoryName: string): CategoryConfigWithIcon | null {
  const category = categoriesData.categories[categoryName as keyof typeof categoriesData.categories];
  
  if (!category) {
    return null;
  }

  const IconComponent = iconMap[category.icon as keyof typeof iconMap] || QuestionMarkCircleIcon;

  return {
    icon: IconComponent,
    color: category.color,
    bgColor: category.bgColor
  };
}

// Get all available categories
export function getAllCategories(): string[] {
  return Object.keys(categoriesData.categories);
}

// Get default configuration for fallback
export function getDefaultConfig(): CategoryConfigWithIcon {
  return {
    icon: QuestionMarkCircleIcon,
    color: 'bg-gray-100 text-gray-800',
    bgColor: 'bg-gray-50'
  };
}
