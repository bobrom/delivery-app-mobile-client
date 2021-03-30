import React, { useEffect, useState } from 'react';
import { getToken } from '../redux/reducers/tokenSlice'
import MainStacks from './Stacks/MainStacks'
import AuthStacks from './Stacks/AuthStacks'
import Loader from './Loader'

import { useDispatch, useSelector } from 'react-redux';

function Main() {
  const [isLoading, setLoading] = useState(false);

  const dispatch = useDispatch()
  const token = useSelector((state) => state.tokenSlice.token)

  useEffect(() => {
    setLoading(true)
    dispatch(getToken())
      .finally(() => setLoading(false))
  }, []);

  return (
    <Loader isLoading={isLoading}>
      {!token ? (
        <AuthStacks />
      ) : (
        <MainStacks />
      )}
    </Loader>
  )
}
export default Main
