import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { IoIosLogOut } from "react-icons/io";
import { AVATAR_CONFIG } from "./Avatar.const";
import type { AvatarProps } from "./Avatar.types";
import { ThemeToggle } from "../ThemeToggle";
import { useAvatar } from "./useAvatar";



export function Avatar({ name, imageUrl }: AvatarProps) {
  const { handleLogout, userName } = useAvatar();
  const displayName = name || userName;
  const avatarUrl = imageUrl || 
    `https://ui-avatars.com/api/?rounded=true&name=${displayName}&background=${AVATAR_CONFIG.background}&color=${AVATAR_CONFIG.color}&size=${AVATAR_CONFIG.size}&font-size=${AVATAR_CONFIG.fontSize}`;

  return (
    <div className="relative">
      <Menu>
        <MenuButton className="focus:outline-none">
          <img 
            className="cursor-pointer rounded-full hover:opacity-90 transition-opacity"
            src={avatarUrl}
            alt={`Avatar de ${displayName}`}
          />
        </MenuButton>
        <MenuItems
          transition
          anchor="bottom end"
          className="absolute right-0 mt-2 w-52 origin-top-right rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] shadow-lg p-1 text-sm focus:outline-none data-[closed]:scale-95 data-[closed]:opacity-0 data-[closed]:pointer-events-none z-50"
        >
          <MenuItem>
            {({ focus }) => (
              <div className={`rounded-lg ${focus ? 'bg-[var(--color-background-tertiary)]' : ''}`}>
                <ThemeToggle className="w-full text-left" />
              </div>
            )}
          </MenuItem>
          <div className="border-t border-[var(--color-border)] my-1"></div>
          <MenuItem>
            {({ focus }) => (
              <button 
                onClick={handleLogout}
                className={`cursor-pointer group flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-red-600 transition-colors ${
                  focus ? 'bg-red-50 dark:bg-red-900/20' : ''
                }`}
              >
                Sair
                <IoIosLogOut className="w-5 h-5"/>
              </button>
            )}
          </MenuItem>
        </MenuItems>
      </Menu>
    </div>
  );
}