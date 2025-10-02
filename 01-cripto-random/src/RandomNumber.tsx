import { useQuery } from "@tanstack/react-query";

const getCriptoNumber = async (): Promise<number> => {
  const resp = await fetch(url).then((res) => res.json());

  return Number(resp);
};

const url =
  "https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new";

export const RandomNumber = () => {
  const { data } = useQuery({
    queryKey: ["randomNumber"],
    queryFn: getCriptoNumber,
  });

  return <div>Random Number: {data}</div>;
};
