import type {PageServerLoad} from './$types';

export const load: PageServerLoad = async ({ cookies }) => {
    let gameId = cookies.get('loldle-gameid');
    if (!gameId) {
        gameId = String(Date.now() ^ (Math.random() * 0x100000000));
        cookies.set('loldle-gameid', gameId, {
            path: "/"
        });
    }
    return {};
};