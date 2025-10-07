// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const navbar = () => {
//   return (
//     <View>
//       <Text>navbar</Text>
//     </View>
//   )
// }

// export default navbar

// const styles = StyleSheet.create({})

import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

const Navbar = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.navItem}>
        <Ionicons name="list" size={26} color="#1E3A8A" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem}>
            <View style={styles.logo}>
                {/* <img src="https://img.freepik.com/free-vector/colorful-letter-gradient-logo-design_474888-2309.jpg?semt=ais_hybrid&w=740&q=80" alt="" /> */}
            </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem}>
        <Ionicons name="bag-handle-outline" size={26} color="#6B7280" />
      </TouchableOpacity>
    </View>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#fff',
    height: 70,
    borderTopWidth: 0.5,
    borderColor: '#E5E7EB',
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
  },
  text: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 3,
  },
  activeText: {
    fontSize: 12,
    color: '#1E3A8A',
    fontWeight: '600',
    marginTop: 3,
  },
  logo:{
    height:50,
    width:50,

  }
});
