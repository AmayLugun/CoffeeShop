import { useEffect, useMemo, useState } from 'react';
import {
  CoffeeCategory,
  CoffeeItem,
  MOCK_COFFEES,
} from '../../../../mocks/coffee.mocks';

export function useHomeScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CoffeeCategory>('All Coffee');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  const filteredCoffees = useMemo<CoffeeItem[]>(() => {
    const query = searchQuery.trim().toLowerCase();

    return MOCK_COFFEES.filter(item => {
      const matchesCategory =
        selectedCategory === 'All Coffee' || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return {
    isLoading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredCoffees,
  };
}
