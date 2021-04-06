import React, { useState } from 'react';
import { View, Button, Platform, Text } from 'react-native';
import { createOrderStyles as styles } from '../../../screens/screensStyles/screensStyles'
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment'
import 'moment/locale/ru'
moment.locale('ru')

export const DateAndTimePicker = ({ setIsDisabled, setDeliveryDate }) => {
  const [date, setDate] = useState(new Date())
  const [minDate, setMinDate] = useState(new Date())
  const [maxDate, setMaxDate] = useState(new Date(moment(minDate).add(3, 'days')));
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);


  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    if (currentDate < minDate) {
      setIsDisabled(true)
    }
    else {
      setIsDisabled(false)
    }
    setDate(currentDate);
    setDeliveryDate(moment(currentDate).format('LLLL'))
  };

  const showMode = (currentMode) => {
    setShow(true);
    setMode(currentMode);
  };

  return (
    <View>
      <View style={styles.view}>
        <Text style={styles.text}>Дата доставки: {moment(date).format('LL')}</Text>
        <Button onPress={() => showMode('date')} title="Выбрать дату доставки" />
      </View>
      <View style={styles.view}>
        <Text style={styles.text}>Время: {moment(date).format('LT')}</Text>
        <Button onPress={() => showMode('time')} title="Выбрать время доставки" />
      </View>
      {show && (
        <DateTimePicker
          testID="dateTimePicker"
          value={date}
          mode={mode}
          is24Hour={true}
          display="default"
          minimumDate={minDate}
          maximumDate={maxDate}
          onChange={onChange}
        />
      )}
    </View>
  );
};