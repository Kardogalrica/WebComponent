class GrupradioRG extends HTMLElement {
	
	static get observedAttributes() {
		return ["data-load"];
	}
	
	static css = `
	
	.horizontal div:nth-child(1) {
		display:flex;
		flex-direction:row;
	}
	
	.horizontal [data-radio] {
		width:var(--width-horizontal);
		justify-content:center;
		align-items:center;
	}
	
	.a-esquerda [data-radio] {
		justify-content:flex-start;
	}
	
	div[data-radio] {
		display:flex;
		margin-top: var(--gap-espace);
	}
	input[type="radio"] {
		width:24px;
		height:24px;
		outline-style: none;
		border:transparent;
		
	}
	
	.radio::before {
		content:"";
		border:1.5px solid #757575;
		background-color:#ffffff;
		border-radius:100px;
		width:22px;
		height:22px;
		display:flex;
	}
	
	.radio:hover::before {
		border:1.5px solid #0091DA;
	}
	
	.radio:checked::after {
		content:"";
		margin:0px;
		border:4px solid #ffffff;
		background-color:#0091DA;
		width:12px;
		height:12px;
		position:absolute;
		border-radius:100%;
		z-index:1;
	}
	.radio:checked::before {
		border: 2px solid #0091DA;width:22px;
		height:20px;
		width:20px;
	}
	.radio:checked {
		border:2px solid #0091DA;
		content:"";
		border-radius:100%;
		display: flex;
		justify-content: center;
		align-items: center;
	}
	
	.menssaguemErro {
		display:none;
		width:100%;
		color:#BC204B;
	}
	
	.invalid .menssaguemErro {
		display:block;
	}
		
	.enable .radio {
		pointer-events: none;
		cursor: not-allowed;
	}
	`
	
	constructor() {
		super()
		
		this.attachShadow({mode:'open'})
		
		const style = document.createElement('style')
		style.innerHTML = GrupradioRG.css;
		const fill = document.createElement('div');
		fill.classList.add('container');
		
		fill.setAttribute('data-container','');
		this.shadowRoot.append(style, fill);
		
		this.renderGrupRadio(fill);
		
	}
	renderGrupRadio(container) {
		container.innerHTML = '<div>'+this.innerHTML + '</div>';
		
		this.adicionaNameRadio();
		this.eventoRadio();
		this.emiteEventoRadio();
		
		this.validoGrupoRadio(container);
		
		this.adicionaClass(container);
		this.enableGrupRadio(container);
		
		this.automaticValidation();
		
	}
	
	adicionaClass(container) {
		
		if( this.dataset.classes === undefined) {
			
		} else {
			let classes = this.dataset.classes.trim().split(' ') || '';
			
			
			
			if(classes === '') {
				
			} else {
				for (let current of classes ) {
				container.classList.add(current);  
				}
			}
		}
		
	}
	
	enableGrupRadio(container) {
		if(this.dataset.enable == undefined || this.dataset.enable != 'True') {
			
		} else {
			container.classList.add('enable');
		}
	}
	
	adicionaNameRadio() {
		let divRadios = this.shadowRoot.querySelectorAll('[data-radio] input[type="radio"]');
		let name = this.dataset.name;
		let checkedValue = this.dataset.valor || '';
		let enable = this.dataset.enable || 'False';
		//console.log(enable);

		for (let current of divRadios ) {
			let valueRadio = current.value;
			current.setAttribute('name',name)
			
			if(checkedValue === valueRadio) {
				current.checked = true;
			} else {
				current.checked = false;
			}
			
			if(enable == 'True') {
				current.disable = true;
			} else {
				current.disable = false;
			}
		}
	}
	
	eventoRadio() {
		
		let divRadios = this.shadowRoot.querySelectorAll('input[type="radio"]');
		
		for (let current of divRadios ) {
			current.addEventListener('input', () => {
				this.dataset.valor = current.value;
				
			})
		};
		
	}

	emiteEventoRadio() {

		this.addEventListener('input', function(event) {
			return event.target.dispatchEvent(

				new CustomEvent('OnChange', {
					bubbles: true,
					detail: {
						dataValor: this.convertValue(),
						dataType: this.verificaTipoValor()
					}
				})

			)
		});
	};
		
	
	validoGrupoRadio(pai) {
		
		let valido = this.dataset.valid || '';
		let valor = this.dataset.valor || '';
		let form = this.dataset.form;
		let menssage = this.dataset.idmessage || '';
		
		
		if(this.hasAttribute('data-valid') && valido == '') {
			
			if(this.hasAttribute('required') && valor == '') {
				if( document.querySelector('#'+form) == undefined) {
				
				} else {
					document.querySelector('#'+form).setAttribute('novalidate','');
				}
				
				if(menssage != '') {
					document.querySelector('#'+menssage).classList.add('not-valid');
				}
			}
		} else { 

			if (valido == 'False') {
				
				if( document.querySelector('#'+form) == undefined) {
					
				} else {
					document.querySelector('#'+form).setAttribute('novalidate','');
				}
				
					if( menssage != '') {
						document.querySelector('#'+menssage).classList.add('not-valid');
					}
					
			} else {
				if( menssage != '') {
						document.querySelector('#'+menssage).classList.remove('not-valid');
					}
			}
		}
		
	}
	
	automaticValidation() {
		let Bntauto = document.querySelector('[data-submite]')
			if(this.hasAttribute('automaticValidation')) {
				document.addEventListener('click', (e)=> { 
					if(e.target == Bntauto) {
						let valido = this.dataset.valid || '';
						let valor = this.dataset.valor || '';
						let form = this.dataset.form;
						let menssage = this.dataset.idmessage || '';
						
						if(this.hasAttribute('required') && valor == '') {
							if( document.querySelector('#'+form) == undefined) {
							
							} else {
								document.querySelector('#'+form).setAttribute('novalidate','');
							}
							
							if(menssage != '') {
								document.querySelector('#'+menssage).classList.add('not-valid');
							}
						}
					}
					
				})
			}
	}
	
	verificaTipoValor() {
		let fristValue = +(this.shadowRoot.querySelectorAll('input[type="radio"]')[0].value)
		
		if(isNaN(fristValue)) {
			return 'text'
		} else {
			return 'number'
		}
	}
	
	convertValue() {
		if(this.verificaTipoValor() == 'text') {
		return this.dataset.valor || '';
		} else {
			return +this.dataset.valor || 0;
		}
	}
	
	get dataValor() {
		return this.convertValue();
	}
	
	get dataType() {
		return this.verificaTipoValor()
	}
	
	get promessaRadio() {
		
		let promisseChangeRadio = new Promise((resolve, reject) => {
					resolve(this.convertValue());
					});
				//console.log(promisseChangeRadio)
		return promisseChangeRadio
	}
	
	attributeChangedCallback(name) {
		
		let conteinerinput = this.shadowRoot.querySelector('[data-container]');
		this.renderGrupRadio(conteinerinput);
		this.removeAttribute('data-load');
	}
}

customElements.define('rg-grupradio', GrupradioRG)



function restValidForm(idForm) {
	document.querySelector('#'+idForm).setAttribute('data-valid','True');
}

function verificaForm(idForm) {
	return document.querySelector('#'+idForm).dataset.valid
}

function actualizaInput(idInput) {
	document.querySelector('#'+idInput).setAttribute('data-load','');
}

function enableInput(idInput,valor) {
	document.querySelector('#'+idInput).setAttribute('data-enable',valor);
	actualizaInput(idInput);
}

function valorInput(idInput,valor) {
	document.querySelector('#'+idInput).setAttribute('data-valor',valor);
	actualizaInput(idInput);
}

function validInput(idInput,valid) {
	document.querySelector('#'+idInput).setAttribute('data-valid',valid);
	actualizaInput(idInput);
}

document.querySelector('#RadioTeste').addEventListener('OnChange', function(event) {
console.log(event.detail.dataValor)
console.log(event.detail.dataType)
})


/*
DECUMNENTACAO:

DATA-SETs UTULIZADOS:

1.valor (valor selecionado)
2.classes (classes a serem adicionadas dentro do conteudo gerado)
3.name (nome da variavel a ser adicionado aoss radiobuttons)
4.valid (se for 'False' apresentará uma border vermelha e adicionará um data-valid="False" ao form associado)
5.enable (se for 'True' bloqueia a ação dos radiobuttons)
6.form (id do form associado)
7.load (se for adicionado ao input obrigará ele a actualizar)

conteudo adicido no seu interior:
exemplo:

'
<div data-radio>
	<input id="radio_1" class="radio" type="radio" value="fruit-1" />
</div>
			
<div data-radio>
	<input id="radio_2" class="radio" type="radio" value="fruit-2"/>
</div>
			
<div data-radio>
	<input id="radio_3" class="radio" type="radio" value="fruit-3"/>
</div>
'

FUNÇÕES:
1.dataValor() (devolverá o valor adicionado)
2.restValidForm(idForm) (obriga que o data-valid do form seja 'True')
3.verificaForm(idForm) (devolve o valor do data-valid do form);
4.actualizaInput(idInput) (obriga o objecto a renderizar novamente);
5.enableInput(idInput,valor) (mete o objecto em read-only ou não);
6.valorInput(idInput,valor) (actualiza o valor selecionado do objecto);
7.validInput(idInput,valid) (torma o objecto valido ou não);
*/

