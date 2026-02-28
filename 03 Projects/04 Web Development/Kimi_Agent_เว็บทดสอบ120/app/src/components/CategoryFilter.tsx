import { categories } from '@/data/questions';
import { Button } from '@/components/ui/button';
import { Filter, Check } from 'lucide-react';

interface CategoryFilterProps {
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
}

export function CategoryFilter({ selectedCategories, onCategoryChange }: CategoryFilterProps) {

  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter(c => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const selectAll = () => {
    onCategoryChange([...categories]);
  };

  const clearAll = () => {
    onCategoryChange([]);
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Programming Fundamentals (Python)': 'bg-blue-100 text-blue-800 border-blue-300',
      'Command Line (Linux/Unix)': 'bg-green-100 text-green-800 border-green-300',
      'Git Basics': 'bg-orange-100 text-orange-800 border-orange-300',
      'Vim Basics': 'bg-purple-100 text-purple-800 border-purple-300',
      'Log Reading & Basic Analysis': 'bg-red-100 text-red-800 border-red-300'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  return (
    <div className="w-full bg-white p-4 rounded-lg shadow-md mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-gray-800">เลือกหมวดหมู่</span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={selectAll}>
            เลือกทั้งหมด
          </Button>
          <Button variant="outline" size="sm" onClick={clearAll}>
            ล้าง
          </Button>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => toggleCategory(category)}
            className={`px-3 py-2 rounded-lg border-2 transition-all duration-200 text-sm font-medium
              ${selectedCategories.includes(category) 
                ? getCategoryColor(category) 
                : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300'}
            `}
          >
            <div className="flex items-center gap-2">
              {selectedCategories.includes(category) && <Check className="w-4 h-4" />}
              <span>{category}</span>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-3 text-sm text-gray-500">
        เลือก {selectedCategories.length} จาก {categories.length} หมวดหมู่
      </div>
    </div>
  );
}
