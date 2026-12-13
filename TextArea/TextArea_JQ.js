class TextareaRG extends HTMLElement {
	
	static css = `
		textarea {
				width:100%;
				border:1px solid #A7A9AC;
				border-radius:4px;
				height:110px;
				padding-left:16px;
				padding-right:16px;
				}
				
		textarea[readonly] {
		background-color:#EFEFEF;
		cursor:no-drop;
				}
				
		textarea:focus,
		textarea:hover {
		border: 1px solid #0091DA;
		outline-style: none;
				}
	`
	static get observedAttributes() {
		return ["data-load"];
	}
	
	constructor() {
		super()
		
		this.attachShadow({mode:'open'})
		
		const style = document.createElement('style');
		
		let count = 0;
		
		style.innerHTML = TextareaRG.css;
		
		const fill = document.createElement('div');
		fill.classList.add('container');
		fill.setAttribute('data-container','');
		
		this.shadowRoot.append(style, fill);
		
		this.renderInput(fill);
		
	}

	renderInput(container) {

		let dataEnable = this.dataset.enable || 'False';
		let type = this.dataset.type || 'text';
		let value = this.dataset.valor || '';
		let datamaxlength = this.dataset.maxlength || 0;
		let placeholder = this.dataset.placeholder || '';
		let valido = this.dataset.valid || 'True';
		let maxlength = ''
		let enable = '';
		let classValido = '';
		
		if(datamaxlength === 0) {
			maxlength = '';
		} else {
			maxlength = 'maxlength = '+datamaxlength;
		}
		
		if(dataEnable === 'True') {
			enable = 'readonly';
		} else {
			enable = '';
		}
		let textareaHtml = '';
		let spanHtml = '';
		textareaHtml=`<textarea `+enable+` data-input type="`+type+`" value="`+value+`" class="input"`+maxlength+` placeholder="`+placeholder+`"></textarea>`;
		container.innerHTML=textareaHtml;
		
		this.shadowRoot.querySelector('[data-input]').addEventListener('input', () =>{
			this.dataset.valor = this.shadowRoot.querySelector('[data-input]').value;
		});
		
		this.adicionaClass(container);
		this.automaticValidation();
		
		/*if(this.dataset.type == 'currency') {
			this.shadowRoot.querySelector('[data-input]').addEventListener('input', () => {
				let valor = this.shadowRoot.querySelector('[data-input]').value
				console.log(valor);
				let ValorC = valor.substr(0,valor.indexOf(' €'));
				console.log(ValorC);
				//ValorC = ValorC.substr(0,ValorC.indexOf(' €'))
				let valorcurrent = +this.shadowRoot.querySelector('[data-input]').value || 0;
				let cash = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(valorcurrent);
				this.dataset.valor = cash;
				this.shadowRoot.querySelector('[data-input]').value = cash;
			});
		};*/
		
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

	
	notificaForm() {
		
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
		
	get dataValor() {
		let datavalor = this.shadowRoot.querySelector('[data-input]').value;

			return datavalor;
	}
	
	get dataType() {
		return 'text'
	}
	
	attributeChangedCallback(name) {
		//console.log(name);
		let conteinerinput = this.shadowRoot.querySelector('[data-container]');
		this.renderInput(conteinerinput);
		this.removeAttribute('data-load');
		this.notificaForm();
		
	}
}

customElements.define('rg-textarea', TextareaRG)

  
/*
DECUMNENTACAO:

DATA-SETs UTULIZADOS:

1.valor (valor selecionado)
2.classes (classes a serem adicionadas dentro do conteudo gerado)
3.valid (se for 'False' apresentará uma border vermelha e adicionará um data-valid="False" ao form associado)
4.enable (se for 'True' bloqueia a ação dos radiobuttons)
5.form (id do form associado)
6.load (se for adicionado ao input obrigará ele a actualizar)

FUNÇÕES:
1.dataValor() (devolverá o valor adicionado)
2.restValidForm(idForm) (obriga que o data-valid do form seja 'True')
3.verificaForm(idForm) (devolve o valor do data-valid do form);
4.actualizaInput(idInput) (obriga o objecto a renderizar novamente);
5.enableInput(idInput,valor) (mete o objecto em read-only ou não);
6.valorInput(idInput,valor) (actualiza o valor selecionado do objecto);
7.validInput(idInput,valid) (torma o objecto valido ou não);
*/