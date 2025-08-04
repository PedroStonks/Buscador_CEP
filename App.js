import React, { useState, useRef } from 'react'; // 1. Importamos o useRef
import { 
    StyleSheet, 
    Text, 
    View, 
    ActivityIndicator, 
    TextInput, 
    TouchableOpacity,
    Keyboard
} from 'react-native';

import api from './src/services/api';
import Cep from './src/services/Via_CEP'; 

export default function App() {

    const [inputCep, setInputCep] = useState(''); 
    const [cepData, setCepData] = useState(null); 
    const [loading, setLoading] = useState(false);

    // 2. Criamos a referência para o nosso TextInput
    const inputRef = useRef(null); 

    async function handleSearchCep() {
        if (inputCep.length !== 8) {
            alert('Por favor, digite um CEP válido com 8 dígitos.');
            setInputCep('');
            return;
        }

        try {
            setLoading(true);
            setCepData(null); 
            const response = await api.get(`ws/${inputCep}/json/`);
            
            if (response.data.erro) {
                alert('CEP não encontrado!');
                setInputCep('');
            } else {
                setCepData(response.data);
            }
            Keyboard.dismiss();

        } catch (error) {
            console.error("Erro ao buscar o CEP:", error);
            alert('Ocorreu um erro ao buscar o CEP. Tente novamente.');
        } finally {
            setLoading(false);
        }
    }

    function handleClear() {
        setInputCep('');
        setCepData(null);
        
        // 4. Usamos a referência para chamar o método focus() do input
        inputRef.current.focus(); 
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Buscador de CEP</Text>

            <TextInput
                // 3. Associamos a referência ao TextInput
                ref={inputRef} 
                style={styles.input}
                placeholder="Digite o CEP (só números)"
                value={inputCep}
                onChangeText={setInputCep}
                keyboardType="numeric"
                maxLength={8}
            />

            <View style={styles.buttonContainer}>
                <TouchableOpacity 
                    style={[styles.button, styles.searchButton]} 
                    onPress={handleSearchCep}
                >
                    <Text style={styles.buttonText}>Pesquisar</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.button, styles.clearButton]} 
                    onPress={handleClear}
                >
                    <Text style={styles.buttonText}>Limpar</Text>
                </TouchableOpacity>
            </View>

            {loading && <ActivityIndicator style={{marginTop: 20}} color={'#121212'} size={40} />}

            {cepData && <Cep data={cepData} />}

        </View>
    );
}

// Os estilos (styles) continuam os mesmos...
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 40,
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 8,
        padding: 15,
        fontSize: 16,
        marginBottom: 20,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around', 
    },
    button: {
        flex: 1, 
        alignItems: 'center',
        padding: 15,
        borderRadius: 8,
    },
    searchButton: {
        backgroundColor: '#007bff',
        marginRight: 10, 
    },
    clearButton: {
        backgroundColor: '#dc3545',
        marginLeft: 10, 
    },
    buttonText: {
        color: '#FFF',
        fontWeight: 'bold',
        fontSize: 16,
    }
});