import { Users } from 'lucide-react'
import React, { useEffect } from 'react'
import { useChatStore } from '../store/useChatStore'
import { useAuthStore } from '../store/useAuthStore';

const RightSidebar = () => {

  const { getTotalMessage, totalMessage } = useChatStore();
  const { getTotalUsers, totalUser, onlineUsers, authUser } = useAuthStore();
  const { users } = useChatStore();

  useEffect(()=> {
    getTotalMessage();
    getTotalUsers();
  }, [totalMessage, totalUser])

  // excluding own id from the list
  const filterUsers = onlineUsers.filter(user => user !== authUser._id);
  const joinedUsers = users.filter(user => filterUsers.includes(user._id));

  return (
    // <!-- Full-height container to demonstrate the sidebar -->

    <aside className="h-full w-20 lg:w-72 flex flex-col transition-all duration-200">

      {/* <!-- Stats Section (Top) --> */}
      <div className="pl-2 border-b border-base-300">
        <div className="stats stats-vertical lg:stats-horizontal shadow w-full">

          <div className="stat place-items-center">
            <div className="stat-title">Total Users</div>
            <div className="stat-value text-primary">{totalUser}</div>
            <div className="stat-desc">Till Now</div>
          </div>

          <div className="stat place-items-center">
            <div className="stat-title">Total Messages</div>
            <div className="stat-value text-secondary">{totalMessage}</div>
            <div className="stat-desc">Till Now</div>
          </div>

        </div>
      </div>

      {/* <!-- Recently Joined Users Section --> */}
      <div className="flex-1 overflow-y-auto pl-2 py-1">
        <h2 className="text-lg text-center font-semibold mt-2 mb-2 text-base-content">
          {joinedUsers.length > 0 ? 'Joined now' : 'Nobody joined now' }
        </h2>

        <ul className="space-y-3">
          {/* <!-- User Item --> */}
          {joinedUsers.map(joinedUser=> 
          <li className="flex items-center space-x-2 p-1 bg-base-100 rounded-lg hover:bg-base-300 transition">
            <div className="avatar online w-5 rounded-full">
              <div className="w-10 rounded-full">
              </div>
            </div>
            <div>
              <div className="font-medium">{joinedUser.fullName}</div>
              {/* <div className="text-xs text-base-content/70">2 min ago</div> */}
            </div>
          </li>
          )}
        </ul>
      </div>

    </aside>
  )
}

export default RightSidebar