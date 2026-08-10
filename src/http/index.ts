import type IReceita from '@/interfaces/IReceita';
import type ICategoria from '@/interfaces/ICategoria';

export async function obterReceitas(): Promise<IReceita[]> {
    const resposta = await fetch('https://gist.githubusercontent.com/antonio-evaldo/002ad55e1cf01ef3fc6ee4feb9152964/raw/07e853b7d0626db51ce2e84bb2f15ca450b7bd7f/receitas.json');
    return resposta.json() as Promise<IReceita[]>;
}

export async function obterCategorias(): Promise<ICategoria[]> {
    const resposta = await fetch('https://gist.githubusercontent.com/antonio-evaldo/002ad55e1cf01ef3fc6ee4feb9152964/raw/86802bed06855cdccc9247dd1fa175c6ccea7dda/categorias.json');
    return resposta.json() as Promise<ICategoria[]>;
}
