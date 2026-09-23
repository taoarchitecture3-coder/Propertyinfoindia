export function calculateStampDuty(
  propertyValue: number,
  gender: 'male' | 'female' | 'joint',
  stampDutyMaleRate: number,
  stampDutyFemaleRate: number,
  registrationFeeRate: number,
  registrationFeeCap: number | null
) {
  if (propertyValue <= 0) {
    return { stampDuty: 0, registrationFee: 0, totalCost: 0 };
  }

  const stampDutyRate = (gender === 'female' || gender === 'joint') ? stampDutyFemaleRate : stampDutyMaleRate;
  const stampDutyAmount = (propertyValue * stampDutyRate) / 100;

  const regFeeAmount = (propertyValue * registrationFeeRate) / 100;
  const cappedRegFee = registrationFeeCap == null ? regFeeAmount : Math.min(regFeeAmount, registrationFeeCap);

  return {
    stampDuty: Math.round(stampDutyAmount),
    registrationFee: Math.round(cappedRegFee),
    totalCost: Math.round(stampDutyAmount + cappedRegFee),
  };
}
