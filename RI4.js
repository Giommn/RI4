import {Cliente, Telefone, Endereco ,Empresa} from './classes_RI4.js'

let empresa = new Empresa ('abc ltda', 'Mercado Online', '9999999999')

let cliente1 = new Cliente('Sindico', '111.111.111-11', new Endereco('SP', 'São José dos Campos', 'Rua a', 123 ))
cliente1.telefones.add(new Telefone(111, 111111111)) 
cliente1.telefones.add(new Telefone(222, 222222222))

let cliente2 = new Cliente ('Sindicu', '222.222.222-22', new Endereco('RJ', 'Rio de Janeiro', 'rua do chapeu' ,456))
cliente2.telefones.add(new Telefone(333, 333333333))
cliente2.telefones.add(new Telefone(444, 444444444)) 

let cliente3 = new Cliente('Sindicou', '333.333.333-33', new Endereco('MG', 'Belo Horizonte', 'rua onde Judas perdeu as botas',789))
cliente3.telefones.add(new Telefone(555, 555555555))
cliente3.telefones.add(new Telefone(606, 666666666))

let cliente4 = new Cliente('Sindicuo',  '444.444.444-44', new Endereco('ES', 'Vitória', 'Rua onde as botas ficaram', 120))
cliente4.telefones.add(new Telefone(777, 777777777))
cliente4.telefones.add(new Telefone(888, 888888888))

let cliente5 = new Cliente('Sindicuou',  '555.555.555-55', new Endereco('AM', 'Manaus', 'Rua do Animal', 341))
cliente5.telefones.add(new Telefone(999, 999999999))
cliente5.telefones.add(new Telefone(123, 123123123))


empresa.clientes.add(cliente1);
empresa.clientes.add(cliente2);
empresa.clientes.add(cliente3);
empresa.clientes.add(cliente4);
empresa.clientes.add(cliente5)

console.log(empresa.detalhe())