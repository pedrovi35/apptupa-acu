import {useState, useEffect} from 'react';
import {useAuth} from '../context/AuthContext';
import {NAVIGATION_ITEMS} from '../utils/constants';

export const useSidebarData = () => {
  const {user} = useAuth();
  const [sidebarItems, setSidebarItems] = useState(NAVIGATION_ITEMS);

  useEffect(() => {
    if (user?.papel) {
      const filteredItems = NAVIGATION_ITEMS.filter(item =>
        item.roles.includes(user.papel)
      );
      setSidebarItems(filteredItems);
    }
  }, [user?.papel]);

  return {
    sidebarItems,
    userRole: user?.papel,
  };
};
