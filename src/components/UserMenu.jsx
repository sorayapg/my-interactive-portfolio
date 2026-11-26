import { Menu, MenuButton, MenuHeading, MenuItem, MenuItems, MenuSection } from '@headlessui/react';
import { Link } from 'react-router-dom';
import {
  ArrowRightStartOnRectangleIcon,
  Cog6ToothIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Menú de usuario del Header (sesión iniciada).
 * Componente de presentación: la lógica de autenticación (confirmación,
 * signOut, navegación) permanece en Header y llega por `onLogout`.
 * El nombre y el email se muestran completos (con salto de línea) para poder
 * leerlos también en dispositivos táctiles.
 */
function UserMenu({ name, email, isAdmin, loggingOut, onLogout }) {
  const { t } = useLanguage();
  const label = name || email;

  return (
    <Menu>
      <div className="relative shrink-0">
        <MenuButton
          aria-label={`${t('header.userMenu')}: ${label}`}
          className="flex items-center gap-1 px-2 sm:px-3 py-2 rounded-full border border-pink-100 bg-white/70 text-sm font-medium text-purple-500
            hover:bg-pink-100 hover:text-pink-600 data-[open]:bg-pink-100
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200
            transition-colors duration-200"
        >
          <UserCircleIcon className="w-5 h-5 shrink-0 text-purple-400" aria-hidden="true" />
          <ChevronDownIcon className="hidden sm:block w-4 h-4 shrink-0 text-purple-300" aria-hidden="true" />
        </MenuButton>

        <MenuItems
          className="absolute right-0 z-50 mt-2 w-60 p-1 rounded-2xl bg-white border border-pink-100 shadow-lg focus:outline-none"
        >
          <MenuSection>
            <MenuHeading as="div" className="mb-1 px-3 py-2 border-b border-pink-100">
              <span className="block text-[10px] font-semibold uppercase tracking-wide text-purple-400">
                {t('header.signedInAs')}
              </span>
              <span className="block mt-0.5 text-sm font-semibold text-gray-700 break-words">{label}</span>
              {email && email !== label && (
                <span className="block text-xs text-gray-500 break-all">{email}</span>
              )}
            </MenuHeading>

            {isAdmin && (
              <MenuItem
                as={Link}
                to="/admin"
                className="flex items-center gap-2 px-3 py-2 mb-1 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium
                  data-[focus]:from-purple-600 data-[focus]:to-pink-600"
              >
                <Cog6ToothIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
                {t('header.adminPanel')}
              </MenuItem>
            )}

            <MenuItem
              as="button"
              type="button"
              disabled={loggingOut}
              onClick={onLogout}
              className="flex w-full items-center gap-2 px-3 py-2 rounded-xl bg-pink-100 text-pink-700 text-sm font-medium text-left
                data-[focus]:bg-pink-200 data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed"
            >
              <ArrowRightStartOnRectangleIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
              {loggingOut ? t('header.loggingOut') : t('header.logout')}
            </MenuItem>
          </MenuSection>
        </MenuItems>
      </div>
    </Menu>
  );
}

export default UserMenu;
