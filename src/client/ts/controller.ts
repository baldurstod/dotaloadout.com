import { Dota2Hero, Dota2Item } from 'loadout';

export type ControllerEvent =
	'changeanimframe'
	| 'characterselected'
	| 'charactersloaded'
	| 'itemclick'
	| 'slotclick'
	| 'opencharacterselector'
	| 'setmarketprices'
	| 'exportobj'
	| 'removeitem'
	| 'closeitemlist'
	| 'openitemlist'
	| 'toolbarshare'
	| 'toolbarpicture'
	| 'toolbarexportfbx'
	| 'toolbarexportobj'
	| 'toolbaroptions'
	| 'toolbar-advanced-options'
	| 'toolbar-bug'
	| 'toolbar-about'
	| 'toolbar-play'
	| 'toolbar-pause'
	| 'toolbar-patreon'
	| 'toolbar-activity-selected'
	| 'toolbar-activity-modifiers'
	| 'panel-options-opened'
	| 'panel-options-closed'
	| 'reset-camera'
	;

// Same as CustomEventInit with required detail
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface ControllerEventInit<T = any> extends EventInit {
	detail: T;
}

export type CharacterSelected = {
	characterId: string,
};

export type ItemClick = {
	character: Dota2Hero,
	itemId: string,
};

export type PersonaChanged = number;

export type SlotClick = string;

export type ToolbarActivitySelected = string;

export type ToolbarActivityModifiers = string[];

export type RemoveItem = {
	character: Dota2Hero,
	itemID: string,
};

export class Controller {
	static readonly #eventTarget = new EventTarget();

	static addEventListener(type: 'changeanimframe', callback: (evt: CustomEvent<number>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'charactersloaded', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'characterselected', callback: (evt: CustomEvent<CharacterSelected>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'closeitemlist', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'openitemlist', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'itemclick', callback: (evt: CustomEvent<ItemClick>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'opencharacterselector', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'panel-options-closed', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'panel-options-opened', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'removeitem', callback: (evt: CustomEvent<RemoveItem>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'reset-camera', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'setmarketprices', callback: (evt: CustomEvent<Map<Dota2Item, string>>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'slotclick', callback: (evt: CustomEvent<string>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbar-activity-modifiers', callback: (evt: CustomEvent<string[]>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbar-activity-selected', callback: (evt: CustomEvent<string>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbar-advanced-options', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbar-about', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbar-bug', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbar-patreon', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbar-pause', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbar-play', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbarexportfbx', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbarexportobj', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbaroptions', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbarpicture', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;
	static addEventListener(type: 'toolbarshare', callback: (evt: CustomEvent<void>) => void, options?: AddEventListenerOptions | boolean): void;

	static addEventListener(type: ControllerEvent, callback: (evt: CustomEvent) => void, options?: AddEventListenerOptions | boolean): void {
		this.#eventTarget.addEventListener(type, callback as (evt: Event) => void, options);
	}

	static dispatchEvent(type: 'changeanimframe', options: ControllerEventInit<number>): boolean;
	static dispatchEvent(type: 'charactersloaded', options?: EventInit): boolean;
	static dispatchEvent(type: 'characterselected', options: ControllerEventInit<CharacterSelected | null>): boolean;
	static dispatchEvent(type: 'closeitemlist', options?: EventInit): boolean;
	static dispatchEvent(type: 'openitemlist', options?: EventInit): boolean;
	static dispatchEvent(type: 'itemclick', options: ControllerEventInit<ItemClick>): boolean;
	static dispatchEvent(type: 'opencharacterselector', options?: EventInit): boolean;
	static dispatchEvent(type: 'panel-options-closed' | 'panel-options-opened', options?: EventInit): boolean;
	static dispatchEvent(type: 'removeitem', options: ControllerEventInit<RemoveItem>): boolean;
	static dispatchEvent(type: 'reset-camera', options?: EventInit): boolean;
	static dispatchEvent(type: 'setmarketprices', options: ControllerEventInit<Map<Dota2Item, string>>): boolean;
	static dispatchEvent(type: 'slotclick', options: ControllerEventInit<string>): boolean;
	static dispatchEvent(type: 'toolbar-activity-modifiers', options: ControllerEventInit<string[]>): boolean;
	static dispatchEvent(type: 'toolbar-activity-selected', options: ControllerEventInit<string>): boolean;
	static dispatchEvent(type: 'toolbar-advanced-options', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbar-about', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbar-bug', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbar-patreon', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbar-pause', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbar-play', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbarexportfbx', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbarexportobj', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbaroptions', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbarpicture', options?: EventInit): boolean;
	static dispatchEvent(type: 'toolbarshare', options?: EventInit): boolean;

	static dispatchEvent(type: ControllerEvent, options?: CustomEventInit): boolean {
		return this.#eventTarget.dispatchEvent(new CustomEvent(type, options));
	}

	static removeEventListener(type: ControllerEvent, callback: EventListenerOrEventListenerObject | null, options?: EventListenerOptions | boolean): void {
		this.#eventTarget.removeEventListener(type, callback, options);
	}
}
