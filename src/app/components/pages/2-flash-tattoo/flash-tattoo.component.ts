import { AfterViewInit, OnDestroy, Component, Inject, Renderer2, ViewEncapsulation } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ScrollRevealDirective } from '../../../directives/scroll-reveal.directive';
import { SectionComponent } from '../../shared/section/section.component';

@Component({
	selector: 'app-flash-tattoo',
	standalone: true,
	imports: [ScrollRevealDirective, SectionComponent],
	templateUrl: './flash-tattoo.component.html',
	styleUrls: ['./flash-tattoo.component.scss'],
	encapsulation: ViewEncapsulation.None
})
export class FlashTattooComponent implements AfterViewInit, OnDestroy {
	private themeObserver?: MutationObserver;

	description = [
		'Além das lembranças no coração, você também poderá levar esse momento marcado na pele. Durante a celebração, teremos um espaço exclusivo de flash tattoo disponível para os convidados.',
		'A flash tattoo é uma tatuagem rápida e <b>permanente</b>, feita no mesmo dia, a partir de desenhos previamente selecionados, com até <b>5 cm</b> de tamanho. As tatuagens serão realizadas <b>no local do evento</b>, ao longo da festa.',
	];
	pinterestBoardUrl = 'https://br.pinterest.com/maiaracbertoldo/flash-tattoo-maidu-casamento/';
	flashAvisos = 'As tatuagens serão realizadas por um profissional experiente em um ambiente seguro e higienizado.';
	flashEnvioTexto = 'Já escolheu a sua? Envie a imagem para a tatuadora antes do casamento: assim ela adianta o decalque e você tatua mais rápido na festa.';
	numeroTatuadora = '5555999015286';
	mensagemTatuadora = 'Oi! Sou convidado(a) do casamento do Eduardo e da Maiara e gostaria de enviar a flash tattoo que escolhi. Segue a imagem:';

	get whatsappTatuadora(): string {
		return `https://wa.me/${this.numeroTatuadora}?text=${encodeURIComponent(this.mensagemTatuadora)}`;
	}

	constructor(
		private readonly renderer: Renderer2,
		@Inject(DOCUMENT) private readonly document: Document
	) { }

	ngAfterViewInit(): void {
		this.setupThemeObserver();

		const existing = this.document.querySelector('script[src*="assets.pinterest.com/js/pinit.js"]');
		if (existing) {
			this.buildPinterestEmbed();
			return;
		}

		const script = this.renderer.createElement('script');
		script.async = true;
		script.defer = true;
		script.src = 'https://assets.pinterest.com/js/pinit.js';
		script.onload = () => this.buildPinterestEmbed();
		this.renderer.appendChild(this.document.body, script);
	}

	private setupThemeObserver(): void {
		const updateTheme = () => {
			const newTheme = this.getCurrentTheme();
			const wrapper = this.document.querySelector('.pinterest-card');
			if (wrapper) {
				wrapper.setAttribute('data-theme', newTheme);
			}
		};

		this.themeObserver = new MutationObserver(updateTheme);
		this.themeObserver.observe(this.document.documentElement, {
			attributes: true,
			attributeFilter: ['data-theme']
		});

		updateTheme();
	}

	private buildPinterestEmbed(): void {
		const pinUtils = (globalThis as typeof globalThis & { PinUtils?: { build: () => void } }).PinUtils;
		if (pinUtils?.build) {
			pinUtils.build();
		}
	}

	ngOnDestroy(): void {
		this.themeObserver?.disconnect();
	}

	private getCurrentTheme(): string {
		return document.documentElement.dataset['theme'] || 'light';
	}
}
