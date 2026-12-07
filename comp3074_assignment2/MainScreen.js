import { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function MainScreen() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  const [pay, setPay] = useState(0);
  const [overtimePay, setOvertimePay] = useState(0);
  const [totalPay, setTotalPay] = useState(0);
  const [tax, setTax] = useState(0);
  const [message, setMessage] = useState('');

  function calculate() {
    // check that nothing is empty
    if (hours === '' || rate === '' || taxRate === '') {
      setMessage('Please fill in all fields.');
      return;
    }

    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate) / 100;

    // check that the values are valid numbers
    if (isNaN(h) || isNaN(r) || isNaN(t) || h < 0 || r < 0 || t < 0) {
      setMessage('Please enter valid positive numbers.');
      return;
    }

    let newPay = 0;
    let newOvertime = 0;

    if (h <= 40) {
      newPay = h * r;
      newOvertime = 0;
    } else {
      newPay = 40 * r;
      newOvertime = (h - 40) * r * 1.5;
    }

    setMessage('');
    setPay(newPay);
    setOvertimePay(newOvertime);
    setTotalPay(newPay + newOvertime);
    setTax(newPay * t);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Hours worked</Text>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Hourly rate</Text>
      <TextInput
        style={styles.input}
        value={rate}
        onChangeText={setRate}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Tax rate (%)</Text>
      <TextInput
        style={styles.input}
        value={taxRate}
        onChangeText={setTaxRate}
        keyboardType="numeric"
      />

      <Button title="Calculate" onPress={calculate} />

      <Text style={styles.error}>{message}</Text>

      <Text style={styles.result}>Pay: ${pay.toFixed(2)}</Text>
      <Text style={styles.result}>Overtime pay: ${overtimePay.toFixed(2)}</Text>
      <Text style={styles.result}>Total pay: ${totalPay.toFixed(2)}</Text>
      <Text style={styles.result}>Tax: ${tax.toFixed(2)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    padding: 8,
    fontSize: 16,
    marginBottom: 10,
  },
  error: {
    color: 'red',
    marginVertical: 10,
  },
  result: {
    fontSize: 18,
    marginVertical: 4,
  },
});