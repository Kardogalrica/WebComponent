class InputRG extends HTMLElement {
	
	static css = `
	.input {
		width:100%;
		border: 1px solid #A7A9AC;
		font-size: 14px;
		height: 48px;
		margin-top:8px;
		background-color:#ffffff;
		color:#444444;
		border-radius:4px;
		padding:0 16px;
	}
	.input[readonly] {
		background-color:#EFEFEF;
		cursor:no-drop;
	}
	[data-input].input:focus,
	[data-input].input:hover {
		border: 1px solid #0091DA;
		outline-style: none;
	}
	.menssaguemErro {
		display:none;
		width:100%;
		color:#BC204B;
	}
	.not-valid {
		border: 1px solid #BC204B;
	}
	.not-valid ~ .menssaguemErro {
		display:block;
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
		
		style.innerHTML = InputRG.css;
		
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
		let pattern = '';
		let step =''
		
		if( type =='currency') {
			type='number'
			pattern = '^\$\d{1,3}(,\d{3})*(\.\d+)?$'
			step = '.01'
		}
		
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
		let inputHtml = '';
		let spanHtml = '';
		inputHtml=`<input `+enable+` data-input type="`+type+`" value="`+value+`" class="input"`+maxlength+` placeholder="`+placeholder+`" pattern="`+pattern+`" step="`+step+`">`;
		container.innerHTML=inputHtml;
		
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
		if (this.dataset.type === 'number') {
			return +datavalor;
			} else {
			return datavalor;
			}
	}
	
	get dataType() {
		return this.dataset.type
	}
	
	attributeChangedCallback(name) {
		//console.log(name);
		let conteinerinput = this.shadowRoot.querySelector('[data-container]');
		this.renderInput(conteinerinput);
		this.removeAttribute('data-load');
		this.notificaForm();
		
	}
}

customElements.define('rg-input', InputRG)


function restValidForm(idForm) {
	document.querySelector('#'+idForm).setAttribute('data-valid','True');
}

function verificaForm(idForm) {
	return document.querySelector('#'+idForm).dataset.valid
}

function actualizaInput(idInput) {
	document.querySelector('#'+idInput).setAttribute('data-load','');
}

function enableNumeroEmail() {
	let valorNome = document.querySelector('#input_name').dataValor;
	
	if(valorNome === '') {
		enableInput('input_numero','True');
		enableInput('input_email','True');
	} else {
		enableInput('input_numero','False');
		enableInput('input_email','False');
	}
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

function mengueFeedBack(menssaguem,tipomenssaguem) {
	let classMessaguem = '';
	
	switch (tipomenssaguem) {
	case 'error':
		classMessaguem = 'feedback-message-error';
    break;
	case 'success':
		classMessaguem = 'feedback-message-success';
    break;
	case 'warning':
		classMessaguem = 'feedback-message-warning';
    break;
	case 'info':
		classMessaguem = 'feedback-message-info';
    break;
	}
	
var div = document.createElement("DIV");
div.classList.add('feedback-message');
div.classList.add(classMessaguem);
div.innerHTML = `<i></i>
				<div class="feedback-message-text">`+menssaguem+`</div>`;
document.body.appendChild(div);
}

document.querySelector('#input_name').addEventListener('keyup', enableNumeroEmail);

document.querySelector('#input_name').addEventListener('keydown', enableNumeroEmail);

document.querySelector('#btn-cancelar').addEventListener('click', () => {
	valorInput('input_name','');
	valorInput('input_numero','');
	valorInput('input_email','');
	
	enableInput('input_numero','True');
	enableInput('input_email','True');
	
	validInput('input_name','True','');
	validInput('input_numero','True','');
	validInput('input_email','True','');
	
	mengueFeedBack('formulario cancelado com sucesso','success');
});

document.querySelector('#btn-validar').addEventListener('click', () => {
	restValidForm('form_1');
	
	let valorNome = document.querySelector('#input_name').dataValor;
	
	if(valorNome === '') {
		validInput('input_name','False','Campo Obrigatorio');
	} else {
		validInput('input_name','True','');
		
		let valorNumero = document.querySelector('#input_numero').dataValor;
		let valorEmail = document.querySelector('#input_email').dataValor;
		
		if(valorNumero === 0 ) {
			validInput('input_numero','False','Campo Obrigatorio');
		} else {
			validInput('input_numero','True','');
		}
		
		if(valorEmail === '' ) {
			validInput('input_email','False','Campo Obrigatorio');
		} else {
			validInput('input_email','True','');
		}
	}
	console.info(verificaForm('form_1'));
	
	
})


setTimeout(() => {
	valorInput('input_name','5123 | Galrica, Ricardo');
	
	enableNumeroEmail();
	
	valorInput('input_numero','');
	valorInput('input_email','');
  }
  , 1000);
  
  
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

meuCarro = {fabricacao:'Ford', modelo:'Mustang', ano:1969};
console.log('teste config: '+meuCarro.modelo);

