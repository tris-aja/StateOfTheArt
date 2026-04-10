import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, 
  StyleSheet, SafeAreaView, StatusBar, Dimensions 
} from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  // --- STATE ---
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);
  
  // State RGB (Default Deep Purple)
  const [r, setR] = useState(25);
  const [g, setG] = useState(25);
  const [b, setB] = useState(40);

  // --- FUNCTIONS ---
  const changeColorRGB = () => {
    setR(Math.floor(Math.random() * 200)); // Batas 200 biar tetep agak gelap & teks putih kebaca
    setG(Math.floor(Math.random() * 200));
    setB(Math.floor(Math.random() * 200));
  };

  const handleDecrement = () => {
    if (count > 0) setCount(count - 1);
  };

  const dynamicBg = `rgb(${r}, ${g}, ${b})`;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: dynamicBg }]}>
      <StatusBar barStyle="light-content" />
      
      {/* BACKGROUND DECORATION (Bulatan cahaya di belakang) */}
      <View style={[styles.circleDeco, { top: -50, left: -50, backgroundColor: 'rgba(255,255,255,0.1)' }]} />
      <View style={[styles.circleDeco, { bottom: -100, right: -50, backgroundColor: 'rgba(0,0,0,0.2)' }]} />

      <View style={styles.mainWrapper}>
        
        {/* CENTERED HEADER SECTION */}
        <View style={styles.headerContainer}>
          <Text style={styles.titleSmall}>QUEST PROJECT</Text>
          <Text style={styles.titleMain}>MAGIC{"\n"}DASHBOARD</Text>
          <View style={styles.glowLine} />
        </View>

        {/* INPUT CARD - GREETING */}
        <View style={styles.glassCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>👤</Text>
            <Text style={styles.cardTitleText}>User Profile</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Ketik nama lo..."
            placeholderTextColor="rgba(255,255,255,0.4)"
            selectionColor="#ffff99"
            onChangeText={(text) => setName(text)}
          />
          <View style={styles.greetingBox}>
            <Text style={styles.helloText}>Halo,</Text>
            <Text style={styles.nameText} numberOfLines={1}>
              {name || 'User'}
            </Text>
          </View>
        </View>

        {/* COUNTER CARD */}
        <View style={styles.glassCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>📊</Text>
            <Text style={styles.cardTitleText}>Statistics</Text>
          </View>
          
          <View style={styles.counterBody}>
            <TouchableOpacity style={styles.roundBtn} onPress={handleDecrement}>
              <Text style={styles.roundBtnText}>−</Text>
            </TouchableOpacity>

            <View style={styles.numberContainer}>
              <Text style={styles.counterValue}>{count}</Text>
              <Text style={styles.unitText}>Points</Text>
            </View>

            <TouchableOpacity style={[styles.roundBtn, styles.btnPlus]} onPress={() => setCount(count + 1)}>
              <Text style={styles.roundBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* FOOTER ACTION */}
        <View style={styles.footer}>
          <TouchableOpacity 
            activeOpacity={0.8}
            style={styles.magicButton} 
            onPress={changeColorRGB}
          >
            <Text style={styles.magicButtonText}>🪄 SWITCH AMBIANCE</Text>
          </TouchableOpacity>
          <Text style={styles.rgbCode}>RGB({r}, {g}, {b})</Text>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  circleDeco: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
  },
  mainWrapper: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
    zIndex: 1,
  },
  headerContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  titleSmall: {
    color: '#ffff99',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 4,
    marginBottom: 5,
  },
  titleMain: {
    color: '#fff',
    fontSize: 38,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 40,
    textShadowColor: 'rgba(255, 255, 255, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  glowLine: {
    width: 60,
    height: 4,
    backgroundColor: '#ffff99',
    marginTop: 15,
    borderRadius: 2,
  },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 30,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  cardTitleText: {
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 15,
    padding: 15,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  greetingBox: {
    marginTop: 15,
    alignItems: 'center',
  },
  helloText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
  },
  nameText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  counterBody: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 10,
  },
  numberContainer: {
    alignItems: 'center',
  },
  counterValue: {
    color: '#fff',
    fontSize: 60,
    fontWeight: '900',
  },
  unitText: {
    color: '#ffff99',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: -10,
  },
  roundBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  btnPlus: {
    backgroundColor: '#ffff99',
    borderColor: '#ffff99',
  },
  roundBtnText: {
    fontSize: 30,
    color: '#fff',
    fontWeight: '300',
  },
  footer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  magicButton: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 18,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  magicButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  rgbCode: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 10,
    marginTop: 12,
    fontFamily: 'monospace',
  }
});