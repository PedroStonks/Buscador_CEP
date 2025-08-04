import React, { useState } from "react";
import { Text, View, StyleSheet, TouchableOpacity, Modal } from "react-native";
import Modal_ViaCep from '../Modal_ViaCep';

// Componentes React devem começar com letra maiúscula por convenção
export default function ViaCep({ data }) {
    const [modalVisible, setModalVisible] = useState(false);

    return (
        <View>
            <View style={styles.card}>
                {/* Exibindo o logradouro (rua) que existe nos dados */}
                <Text style={styles.titulo}>{data.logradouro}</Text>
            </View>

            <View style={styles.areaBotao}>
                <TouchableOpacity style={styles.botao} onPress={() => setModalVisible(true)}>
                    <Text style={styles.textoBotao}>Ver mais</Text>
                </TouchableOpacity>
            </View>

            <View>
                <Modal animationType="slide" visible={modalVisible} transparent={true}>
                    {/* Passando a prop 'Cep' com os dados */}
                    <Modal_ViaCep Cep={data} voltar={() => setModalVisible(false)} />
                </Modal>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#a6a6a6',
        margin: 15,
        elevation: 2,
        borderRadius: 10,
        padding: 15 // Adicionado padding para o texto não colar na borda
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    areaBotao: {
        alignItems: 'flex-end',
        marginTop: -45,
        marginRight: 19,
    },
    botao: {
        marginTop:40,
        width: 90,
        backgroundColor: '#000',
        padding: 7,
        borderRadius: 8,
        opacity: 0.8
    },
    textoBotao: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 15,
        textAlign: 'center'
    }
});