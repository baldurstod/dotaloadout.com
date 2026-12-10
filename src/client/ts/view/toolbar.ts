import { bugReportSVG, manufacturingSVG, moreHorizSVG, patreonLogoSVG, pauseSVG, photoCameraSVG, playSVG, print3dSVG, settingsSVG, shareSVG, viewInArSVG } from 'harmony-svg';
import { JSONObject } from 'harmony-types';
import { createElement, hide, show } from 'harmony-ui';
import activities from '../../json/activities.json';
import { ENABLE_PATREON_POWERUSER } from '../bundleoptions';
import { Controller, ControllerEvent } from '../controller';

function createButton(svg: string, event: ControllerEvent, i18n: string): HTMLElement {
	return createElement('div', {
		class: 'toolbar-button',
		i18n: { title: i18n, },
		innerHTML: svg,
		$click: () => Controller.dispatchEvent(event as any, {}),
	});
}

export class Toolbar {
	#htmlElement?: HTMLElement;
	#htmlPlay?: HTMLElement;
	#htmlPause?: HTMLElement;
	#htmlExportFBXButton?: HTMLElement;
	#htmlExportOBJButton?: HTMLElement;
	#htmlActivitySelector?: HTMLSelectElement;
	#htmlActivityModifiers?: HTMLInputElement;

	constructor() {
		this.#initListeners();
	}

	#initListeners(): void {
		Controller.addEventListener('toolbar-play', () => {
			hide(this.#htmlPlay);
			show(this.#htmlPause);

		});
		Controller.addEventListener('toolbar-pause', () => {
			show(this.#htmlPlay);
			hide(this.#htmlPause);
		});
	}

	#initHTML(): HTMLElement {
		this.#htmlElement = createElement('div', {
			class: 'toolbar',
			childs: [
				createElement('div', {
					class: 'toolbar-items',
					childs: [
						/*createElement('div', {
							innerText: 'characters',
							$click: () => Controller.dispatchEvent(new CustomEvent('displaycharacters')),
						}),
						createElement('div', {
							innerText: 'weapons',
							$click: () => Controller.dispatchEvent(new CustomEvent('displayweapons')),
						}),*/
					],
				}),
				createElement('div', {
					class: 'toolbar-activity',
					childs: [
						this.#htmlActivitySelector = createElement('select', {
							class: 'toolbar-activity-selector',
							$change: event => this.#handleActivitySelected((event.target as HTMLSelectElement).value),
						}) as HTMLSelectElement,
						this.#htmlActivityModifiers = createElement('input', {
							class: 'toolbar-activity-modifiers',
							placeholder: 'loadout injured haste aggressive',
							$change: event => this.#handleActivityModifiersChanged((event.target as HTMLSelectElement).value),
							$keyup: event => this.#handleActivityModifiersChanged((event.target as HTMLSelectElement).value),
						}) as HTMLInputElement,
					],
				}),
				createElement('div', {
					class: 'toolbar-buttons',
					childs: [
						this.#htmlPlay = createButton(playSVG, 'toolbar-play', '#play'),
						this.#htmlPause = createButton(pauseSVG, 'toolbar-pause', '#pause'),
						createButton(shareSVG, 'toolbarshare', '#share_current_loadout'),
						createButton(photoCameraSVG, 'toolbarpicture', '#save_picture'),
						this.#htmlExportFBXButton = createButton(viewInArSVG, 'toolbarexportfbx', '#export_fbx'),
						this.#htmlExportOBJButton = createButton(print3dSVG, 'toolbarexportobj', '#export_for_3d_print'),
						createButton(bugReportSVG, 'toolbar-bug', '#report_bug'),
						createButton(settingsSVG, 'toolbaroptions', '#options'),
						createButton(manufacturingSVG, 'toolbar-advanced-options', '#advanced_options'),
						createButton(moreHorizSVG, 'toolbar-about', '#about'),
						createButton(patreonLogoSVG, 'toolbar-patreon', '#patreon'),
					]
				}),
			],
		});

		for (const activityName in activities) {
			const activityLabel = (activities as JSONObject)[activityName];
			createElement('option', {
				parent: this.#htmlActivitySelector,
				value: activityName,
				innerText: `${activityLabel as string}`,
			});
		}

		hide(this.#htmlPlay);
		return this.#htmlElement;
	}

	get htmlElement(): HTMLElement {
		return this.#htmlElement ?? this.#initHTML();
	}

	setMode(): void {
		if (ENABLE_PATREON_POWERUSER) {
			this.#htmlExportOBJButton?.classList.remove('disabled');
			this.#htmlExportFBXButton?.classList.remove('disabled');
		} else {
			this.#htmlExportOBJButton?.classList.add('disabled');
			this.#htmlExportFBXButton?.classList.add('disabled');
		}
	}

	#handleActivitySelected(activity: string): void {
		Controller.dispatchEvent('toolbar-activity-selected', { detail: activity });
	}

	#handleActivityModifiersChanged(modifiers: string): void {
		Controller.dispatchEvent('toolbar-activity-modifiers', { detail: modifiers.split(' ') });
	}

	setActivity(activity: string): void {
		if (this.#htmlActivitySelector) {
			this.#htmlActivitySelector.value = activity;
		}
	}

	setModifiers(modifiers: string[]): void {
		if (this.#htmlActivityModifiers) {
			this.#htmlActivityModifiers.value = modifiers.join(' ');
		}
	}
}
