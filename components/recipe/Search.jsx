import { Input } from "../ui/input";
import { Button } from "../ui/button";

const Search = () => {
  const handleSearch = async (e) => {
    e.preventDefault();
  };

  return (
    <form className="flex items-center gap-2" onSubmit={handleSearch}>
      <Input type="text" placeholder="Search recipes..." className="w-64" />
      <Button size="sm">Search</Button>
    </form>
  );
};

export default Search;
