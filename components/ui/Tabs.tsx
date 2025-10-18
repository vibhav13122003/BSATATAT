import { clsx } from "clsx";

interface Tab {
  label: string;
  count: number;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabClick: (tabLabel: string) => void;
}

export const Tabs = ({ tabs, activeTab, onTabClick }: TabsProps) => {
  return (
    <div className='border-b border-gray-200'>
      <nav className='-mb-px flex space-x-6' aria-label='Tabs'>
        {tabs.map((tab) => (
          <button
            key={tab.label}
            onClick={() => onTabClick(tab.label)}
            className={clsx(
              "whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm",
              {
                "border-red-600 text-red-600": activeTab === tab.label,
                "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300":
                  activeTab !== tab.label,
              }
            )}
          >
            {tab.label}
            <span
              className={clsx(
                "ml-2 text-xs font-bold rounded-full px-2 py-0.5",
                {
                  "bg-red-100 text-red-700": activeTab === tab.label,
                  "bg-gray-200 text-gray-700": activeTab !== tab.label,
                }
              )}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};
