import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('Email deve ter um formato válido')
    .required('Email é obrigatório'),
  senha: yup
    .string()
    .min(6, 'Senha deve ter pelo menos 6 caracteres')
    .required('Senha é obrigatória'),
});

export const registerSchema = yup.object().shape({
  nome: yup
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .required('Nome é obrigatório'),
  email: yup
    .string()
    .email('Email deve ter um formato válido')
    .required('Email é obrigatório'),
  senha: yup
    .string()
    .min(6, 'Senha deve ter pelo menos 6 caracteres')
    .required('Senha é obrigatória'),
  confirmarSenha: yup
    .string()
    .oneOf([yup.ref('senha')], 'Senhas devem ser iguais')
    .required('Confirmação de senha é obrigatória'),
});

export const forgotPasswordSchema = yup.object().shape({
  email: yup
    .string()
    .email('Email deve ter um formato válido')
    .required('Email é obrigatório'),
});

export const pessoaSchema = yup.object().shape({
  nome: yup
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .required('Nome é obrigatório'),
  email: yup
    .string()
    .email('Email deve ter um formato válido')
    .required('Email é obrigatório'),
  telefone: yup
    .string()
    .matches(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Telefone deve ter o formato (XX) XXXXX-XXXX')
    .required('Telefone é obrigatório'),
  documento: yup
    .string()
    .required('Documento é obrigatório'),
});

export const servidorSchema = yup.object().shape({
  nome: yup
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .required('Nome é obrigatório'),
  email: yup
    .string()
    .email('Email deve ter um formato válido')
    .required('Email é obrigatório'),
  telefone: yup
    .string()
    .matches(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Telefone deve ter o formato (XX) XXXXX-XXXX')
    .required('Telefone é obrigatório'),
  matricula: yup
    .string()
    .required('Matrícula é obrigatória'),
  cargo: yup
    .string()
    .required('Cargo é obrigatório'),
  departamento: yup
    .string()
    .required('Departamento é obrigatório'),
});

export const visitaSchema = yup.object().shape({
  visitanteNome: yup
    .string()
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .required('Nome do visitante é obrigatório'),
  visitanteEmail: yup
    .string()
    .email('Email deve ter um formato válido')
    .required('Email do visitante é obrigatório'),
  visitanteTelefone: yup
    .string()
    .matches(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Telefone deve ter o formato (XX) XXXXX-XXXX')
    .required('Telefone do visitante é obrigatório'),
  servidorNome: yup
    .string()
    .required('Nome do servidor é obrigatório'),
  dataVisita: yup
    .date()
    .min(new Date(), 'Data da visita deve ser futura')
    .required('Data da visita é obrigatória'),
  horaVisita: yup
    .string()
    .required('Hora da visita é obrigatória'),
  motivo: yup
    .string()
    .min(10, 'Motivo deve ter pelo menos 10 caracteres')
    .required('Motivo da visita é obrigatório'),
});
