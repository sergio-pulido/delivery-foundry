'use client';

import { useTranslation } from 'react-i18next';

interface StatusBadgeProps {
  /** The status value to display (e.g., 'active', 'completed', 'endangered') */
  status: string;
  /** The type of entity this status belongs to */
  type: 'forest' | 'project' | 'organization' | 'event' | 'article';
  /** Additional CSS classes to apply */
  className?: string;
  /** The size of the badge */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * StatusBadge component for displaying entity statuses with proper translations and styling.
 * 
 * @example
 * ```tsx
 * // Forest conservation status
 * <StatusBadge status="endangered" type="forest" />
 * 
 * // Project status
 * <StatusBadge status="active" type="project" size="lg" />
 * 
 * // Organization status
 * <StatusBadge status="pending" type="organization" className="my-2" />
 * ```
 */
export default function StatusBadge({ 
  status, 
  type, 
  className = '',
  size = 'md'
}: StatusBadgeProps) {
  const { t } = useTranslation();

  const getStatusConfig = () => {
    switch (type) {
      case 'forest':
        return {
          critically_endangered: { color: 'bg-red-600', text: t('forests.filters.conservationStatus.options.critically_endangered', 'Critically Endangered') },
          endangered: { color: 'bg-red-500', text: t('forests.filters.conservationStatus.options.endangered', 'Endangered') },
          vulnerable: { color: 'bg-orange-500', text: t('forests.filters.conservationStatus.options.vulnerable', 'Vulnerable') },
          near_threatened: { color: 'bg-yellow-500', text: t('forests.filters.conservationStatus.options.near_threatened', 'Near Threatened') },
          stable: { color: 'bg-green-500', text: t('forests.filters.conservationStatus.options.stable', 'Stable') },
          least_concern: { color: 'bg-green-400', text: t('forests.filters.conservationStatus.options.least_concern', 'Least Concern') }
        };
      case 'project':
        return {
          active: { color: 'bg-green-500', text: t('projects.filters.status.options.active', 'Active') },
          planned: { color: 'bg-blue-500', text: t('projects.filters.status.options.planned', 'Planned') },
          completed: { color: 'bg-blue-600', text: t('projects.filters.status.options.completed', 'Completed') },
          paused: { color: 'bg-yellow-500', text: t('projects.filters.status.options.paused', 'Paused') }
        };
      case 'organization':
        return {
          active: { color: 'bg-green-500', text: t('organizations.status.active', 'Active') },
          inactive: { color: 'bg-gray-500', text: t('organizations.status.inactive', 'Inactive') },
          pending: { color: 'bg-yellow-500', text: t('organizations.status.pending', 'Pending') },
          suspended: { color: 'bg-red-500', text: t('organizations.status.suspended', 'Suspended') }
        };
      case 'event':
        return {
          upcoming: { color: 'bg-blue-500', text: t('events.status.upcoming', 'Upcoming') },
          ongoing: { color: 'bg-green-500', text: t('events.status.ongoing', 'Ongoing') },
          completed: { color: 'bg-gray-500', text: t('events.status.completed', 'Completed') },
          cancelled: { color: 'bg-red-500', text: t('events.status.cancelled', 'Cancelled') }
        };
      case 'article':
        return {
          published: { color: 'bg-green-500', text: t('articles.status.published', 'Published') },
          draft: { color: 'bg-gray-500', text: t('articles.status.draft', 'Draft') },
          review: { color: 'bg-yellow-500', text: t('articles.status.review', 'Under Review') },
          archived: { color: 'bg-gray-600', text: t('articles.status.archived', 'Archived') }
        };
      default:
        return {};
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-2 py-0.5 text-xs';
      case 'lg':
        return 'px-4 py-2 text-base';
      default: // md
        return 'px-3 py-1 text-sm';
    }
  };

  const statusConfig = getStatusConfig();
  const config = statusConfig[status as keyof typeof statusConfig] || { 
    color: 'bg-gray-500', 
    text: t('common.status.unknown', 'Unknown') 
  };

  return (
    <span 
      className={`
        ${getSizeClasses()} 
        font-format-grotesk-fett 
        text-white 
        rounded-full 
        shadow-sm
        ${config.color} 
        ${className}
      `}
    >
      {config.text}
    </span>
  );
}
