import { supabase } from "../utils/supabaseClient";
import type { Data, Todos } from "../utils/types";

export const useTodos = async (): Promise<Data> => {
  const { data, error } = await supabase
    .from("todos")
    .select("*")
    .order("id", { ascending: true });

  return { todos: data as Todos[] || [] , error };
};
