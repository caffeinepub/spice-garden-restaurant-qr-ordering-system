import { useState } from 'react';
import { Plus, UtensilsCrossed } from 'lucide-react';
import { MenuItemCard } from '@/components/menu/MenuItemCard';
import { MenuFilters } from '@/components/menu/MenuFilters';
import { AddMenuItemModal } from '@/components/menu/AddMenuItemModal';
import { SAMPLE_MENU_ITEMS, type UIMenuItem } from '@/lib/sampleData';

export function Menu() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [items, setItems] = useState<UIMenuItem[]>(SAMPLE_MENU_ITEMS);

  const filtered = items.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const handleAdd = (newItem: {
    name: string;
    category: string;
    price: number;
    description: string;
    imageUrl: string;
    available: boolean;
  }) => {
    const item: UIMenuItem = {
      id: `custom-${Date.now()}`,
      name: newItem.name,
      category: newItem.category,
      price: newItem.price,
      description: newItem.description,
      imageFile: '',
      available: newItem.available,
    };
    setItems((prev) => [...prev, item]);
  };

  return (
    <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Menu Management</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {items.length} items · {items.filter((i) => i.available).length} available
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors shadow-xs"
        >
          <Plus size={15} />
          Add Item
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <MenuFilters
          search={search}
          onSearchChange={setSearch}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <UtensilsCrossed size={28} className="text-muted-foreground/50" />
          </div>
          <p className="text-foreground font-medium">No items found</p>
          <p className="text-muted-foreground text-sm mt-1">
            Try adjusting your search or category filter
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}

      <AddMenuItemModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAdd}
      />
    </div>
  );
}
