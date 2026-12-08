export type FavoriteLikeProps = {
  count: number;
  isActive: boolean;
  onClick: (nextIsActive: boolean) => void;
  disabled?: boolean;
  className?: string;
};
