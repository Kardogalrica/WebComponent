function createInputRg(config) {
	
	let rgInput = document.createElement('rg-input');
	
	if(config.id != '') {
		rgInput.setAttribute('id',config.id);
	}
	
	if(config.classes != '') {
		rgInput.setAttribute('data-classes', config.classes);
	} 
	
	if(config.form != '') {
		rgInput.setAttribute('data-form', config.form);
	}
	
	if(config.valor != '') {
		rgInput.setAttribute('data-valor', config.valor);
	}
	
	if(config.type != '') {
		rgInput.setAttribute('data-type', config.type);
	}
	
	if(config.maxlength != '') {
		rgInput.setAttribute('data-maxlength', config.maxlength);
	}
	
	if (config.enable) {
		rgInput.setAttribute('data-enable', 'True');
	}
	
	if(config.placeholder != '') {
		rgInput.setAttribute('data-placeholder', config.placeholder);
	}
	
	if(config.idmessage != '') {
		rgInput.setAttribute('data-idmessage', config.idmessage);
	}
	
	if(config.atributos.length >= 0) {
		for (let current of config.atributos ) {
			rgInput.setAttribute(current.chave, current.valor);
		}
	}
	
	if (config.automaticValidation) {
		rgInput.setAttribute('automaticValidation', '');
	}
	
	if (config.required) {
		rgInput.setAttribute('required', '');
	}
	
	rgInput.setAttribute('data-load','');
	
	return rgInput
}

divName = document.querySelector('#div_name');
divNumero = document.querySelector('#div_numero');
divEmail = document.querySelector('#div_email');
divSalario = document.querySelector('#div_salario');


const configName = {
	id:'input_name',
	form:'form_1',
	valor:'',
	type:'text',
	maxlength:50,
	enable:false,
	placeholder:'Insira o Nome do Utilizador',
	idmessage:'menssageError_1',
	automaticValidation:true,
	required:true,
	classes:'',
	atributos:[	{chave:'data-input',valor:''} ]
}

const configNumero = {
	id:'input_Numero',
	form:'form_1',
	valor:'',
	type:'number',
	maxlength:4,
	enable:false,
	placeholder:'Insira o Numero Utilizador',
	idmessage:'menssageError_2',
	automaticValidation:true,
	required:true,
	classes:'',
	atributos:[	{chave:'data-input',valor:''} ]
}

const configEmail = {
	id:'input_Email',
	form:'form_1',
	valor:'',
	type:'email',
	maxlength:50,
	enable:false,
	placeholder:'Insira o Email do Utilizador',
	idmessage:'menssageError_3',
	automaticValidation:false,
	required:false,
	classes:'',
	atributos:[	{chave:'data-input',valor:''} ]
}

const configSalario = {
	id:'input_Salario',
	form:'form_1',
	valor:'1.01',
	type:'currency',
	maxlength:50,
	enable:false,
	placeholder:'Insira o salario do Utilizador',
	idmessage:'menssageError_4',
	automaticValidation:true,
	required:true,
	classes:'',
	atributos:[	{chave:'data-input',valor:''} ]
}




divName.appendChild(createInputRg(configName));

divNumero.appendChild(createInputRg(configNumero));

divEmail.appendChild(createInputRg(configEmail));

divSalario.appendChild(createInputRg(configSalario));
