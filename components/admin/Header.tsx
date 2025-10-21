interface Props {
  full_name: string;
}

const Header = ({ full_name }: Props) => {
  return (
    <header className="admin-header">
      <div>
        <h2 className="text-2xl font-semibold text-dark-400">
          {full_name}
        </h2>
        <p className="text-base text-slate-500">
          Monitor all of your users and services here
        </p>
      </div>

      {/*<p>Search</p>*/}
    </header>
  );
};
export default Header;
