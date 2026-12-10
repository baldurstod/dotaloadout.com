import { createElement } from 'harmony-ui';
import { Dota2HeroTemplate, Dota2HeroTemplates } from 'loadout';

export function createCharacterElement(characterTemplate: Dota2HeroTemplate): HTMLElement {
	const heroCount = Dota2HeroTemplates.heroCount;

	const pos = getHeroPos(characterTemplate);
	return createElement('div', {
		class: 'character-selector-character',
		childs: [
			createElement('div', {
				class: 'icon ' + (characterTemplate.isHero() ? 'hero-icon' : `world-slot-${characterTemplate.id}`),
				// Hero order id starts at 1
				// we use heroCount - 1 to acknowledge the fact that 0% means top is aligned with top edge and 100% bottom is aligned with bottom edge
				...(characterTemplate.isHero()) && { style: `--side:${pos[0]};--col:${pos[1]};--row:${pos[2]};` },
			}),
			createElement('div', {
				class: 'hero-name',
				innerText: characterTemplate.name,
			}),
		],
	});
}

const IMG_HEIGHT = 144;
const IMG_WIDTH = 256;

export function getHeroPos(hero: Dota2HeroTemplate): [number, number, number] {
	const heroCount = Dota2HeroTemplates.heroCount;

	// Compute the image side
	const side = Math.ceil(Math.sqrt(heroCount));
	const actualRows = Math.ceil(heroCount / side);

	const heroId = hero.heroOrderId - 1;
	const col = heroId % side;
	const row = Math.floor(heroId / side);

	return [side, col, row];
}
