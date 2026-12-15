interface Props {
  cartItemsCount: number;
}
const NavBar = ({ cartItemsCount }: Props) => {
  return (
    <>
      <div>NavBar</div>
      <div>{cartItemsCount}</div>
    </>
  );
};

export default NavBar;
