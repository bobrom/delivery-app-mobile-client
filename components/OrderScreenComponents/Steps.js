import React from 'react'
import { statusTypes } from '../../constants/constants'
import { ProgressSteps, ProgressStep } from 'react-native-progress-steps';

export const Steps = ({ status }) => {
  return (
    <ProgressSteps labelFontSize={11}
      completedProgressBarColor='#0275d8'
      completedStepIconColor='#0275d8'
      activeStepIconBorderColor='#0275d8'
      activeLabelColor='#0275d8'
      activeStep={status}
    >
      <ProgressStep label={statusTypes[1]} removeBtnRow>
      </ProgressStep>
      <ProgressStep label={statusTypes[2]} removeBtnRow>
      </ProgressStep>
      <ProgressStep label={statusTypes[3]} removeBtnRow>
      </ProgressStep>
    </ProgressSteps >
  )
}