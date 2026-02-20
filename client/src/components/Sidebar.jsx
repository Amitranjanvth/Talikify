import { useContext, useEffect, useState } from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { ChatContext } from '../../context/ChatContext.jsx'
import { AuthContext } from '../../context/Authcontext.jsx'

const Sidebar = () => {
  const navigate = useNavigate()

  const {
    getUsers,
    users,
    selectedUser,
    setSelectedUser,
    unSeenMessages
  } = useContext(ChatContext)

  const { logout, onlineUsers } = useContext(AuthContext)

  // ❗ search input must be string
  const [input, setInput] = useState('')

  const filteredUsers = input
    ? users.filter((user) =>
        user.fullName.toLowerCase().includes(input.toLowerCase())
      )
    : users

  useEffect(() => {
    getUsers()
  }, [onlineUsers, getUsers])

  // 🔥 SAFE ONLINE CHECK (handles string / object / ObjectId)
  const isUserOnline = (userId) => {
    return onlineUsers?.some(
      (onlineUser) =>
        String(
          onlineUser?.userId || onlineUser?._id || onlineUser
        ) === String(userId)
    )
  }

  return (
    <div
      className={`pb-5 bg-[#8185B2]/10 h-full rounded-r-xl text-white ${
        selectedUser ? 'max-md:hidden' : ''
      }`}
    >
      {/* HEADER */}
      <div className='pb-5'>
        <div className='flex justify-between items-center pl-3 pt-2'>
          <img
            className='max-w-8 rounded-full'
            src={assets.logo_big}
            alt='logo'
          />

          <div className='relative py-2 px-4 group'>
            <img
              src={assets.menu_icon}
              alt='menu-icon'
              className='max-h-5 cursor-pointer'
            />

            <div className='absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-[#282142] border border-gray-600 text-gray-100 hidden group-hover:block'>
              <p
                onClick={() => navigate('/profile')}
                className='cursor-pointer text-sm'
              >
                Edit Profile
              </p>
              <hr className='my-2 border-t border-gray-500' />
              <p
                onClick={logout}
                className='cursor-pointer text-sm'
              >
                Logout
              </p>
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <div className='bg-[#282142] rounded-full flex items-center gap-2 py-3 px-4 mt-5 mx-3'>
          <img
            src={assets.search_icon}
            alt='search'
            className='w-3'
          />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type='text'
            className='bg-transparent border-none outline-none text-white text-xs placeholder-[#8c8c8c] flex-1'
            placeholder='Search'
          />
        </div>
      </div>

      {/* USERS LIST */}
      <div className='flex flex-col'>
        {filteredUsers.map((user) => {
          const online = isUserOnline(user._id)

          return (
            <div
              key={user._id}
              onClick={() => setSelectedUser(user)}
              className={`relative flex items-center gap-2 p-2 px-4 rounded cursor-pointer max-sm:text-sm ${
                selectedUser?._id === user._id
                  ? 'bg-[#252142]/50'
                  : ''
              }`}
            >
              <img
                src={user?.profilePic || assets.avatar_icon}
                alt={user.fullName}
                className='w-[35px] aspect-square rounded-full'
              />

              <div className='flex flex-col leading-5'>
                <p>{user.fullName}</p>
                <span
                  className={
                    online
                      ? 'text-green-400 text-xs'
                      : 'text-neutral-400 text-xs'
                  }
                >
                  {online ? 'Online' : 'Offline'}
                </span>
              </div>

              {unSeenMessages?.[user._id] > 0 && (
                <p className='absolute top-4 right-4 text-xs h-5 w-5 flex justify-center items-center rounded-full bg-violet-500/50'>
                  {unSeenMessages[user._id]}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Sidebar
