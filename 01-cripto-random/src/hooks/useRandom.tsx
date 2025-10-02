import { useQuery } from "@tanstack/react-query";

const getCriptoNumber = async (): Promise<number> => {
  const resp = await fetch(url).then((res) => res.json());

  return Number(resp);
};

const url =
  "https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new";

export const useRandom = () => {
  // isLoading - es cuando no tenemos ningun tipo de valor
  // isFetching - es cuando la petición se encuentra en curso
  // data - obtiene la info de la peticion
  // error - nos retorna el error de la petición
  // refetch - nos permite ejecutar nuevamente la petición
  const randomQuery = useQuery({
    queryKey: ["randomNumber"],
    queryFn: getCriptoNumber,
    staleTime: 1000 * 60, // mantiene vivo el valor actual durante el tiempo establecido en milisegundos
    // retry: 5 // cantidad de intentos a realizar antes del error
  });

  return { randomQuery };
};
