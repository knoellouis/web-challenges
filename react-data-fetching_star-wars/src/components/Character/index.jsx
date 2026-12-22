import Card from "../Card";
import useSWR from "swr";

const fetcher = (...args) => fetch(...args).then((response) => response.json());

export default function Character({ id }) {
  const URL = `https://swapi.py4e.com/api/people/${id}`;
  const { data, error, isLoading } = useSWR(URL, fetcher);

  if (error) return <div>{error.message}</div>;
  if (isLoading) return <div>loading...</div>;

  console.log(data, data.name, data.height, data.eye_color, data.birth_year);

  return (
    <Card
      id={id}
      name={data.name}
      height={data.height}
      eyeColor={data.eye_color}
      birthYear={data.birth_year}
    />
  );
}
