import { create } from 'zustand';
import { request } from '@/lib/request';
import { Resource } from '@/types/resource';
import { featuredResources as mockFeaturedResources } from '@/data/featuredResources';

interface ResourceState {
  resources: Resource[];
  isLoading: boolean;
  error: string | null;
  fetchResources: () => Promise<void>;
}

export const useResourceStore = create<ResourceState>((set) => ({
  resources: [],
  isLoading: false,
  error: null,
  
  fetchResources: async () => {
    set({ isLoading: true, error: null });
    try {
      const res: any = await request('/resources/list/page?current=1&size=100');
      
      const mappedResources: Resource[] = res.records.map((item: any) => ({
        id: item.id,
        title: item.title || 'Untitled Resource',
        description: item.description || 'No description available',
        type: item.resourcetype || 'course',
        skill: item.skill || 'programming',
        level: item.level || 'beginner',
        price: item.price != null ? Number(item.price) : 0,
        originalPrice: item.originalPrice ? Number(item.originalPrice) : undefined,
        rating: item.rating != null ? Number(item.rating) : 5.0,
        reviewCount: item.reviewCount || 0,
        duration: item.duration,
        author: item.instructor || 'Unknown Instructor',
        thumbnail: item.thumbnail || 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=2128',
        tags: item.tags ? (typeof item.tags === 'string' ? item.tags.split(',') : item.tags) : [],
        featured: item.ispublished === 1,
      }));

      // If backend has no data yet, fallback to mock data for demonstration
      if (mappedResources.length === 0) {
        set({ resources: mockFeaturedResources, isLoading: false });
      } else {
        set({ resources: mappedResources, isLoading: false });
      }
    } catch (error: any) {
      console.error('Failed to fetch resources:', error);
      // Fallback to mock data on error
      set({ resources: mockFeaturedResources, error: error.message, isLoading: false });
    }
  }
}));