import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, Stack, Typography } from '@mui/material';
import { exerciseOptions } from '../utils/fetchData';

const ExerciseCard = ({ exercise }) => {
	const [imageUrl, setImageUrl] = useState('');

	useEffect(() => {
		const fetchImage = async () => {
			try {
				const response = await fetch(
					`https://exercisedb.p.rapidapi.com/image?exerciseId=${exercise.id}&resolution=180`,
					exerciseOptions,
				);

				if (response.ok) {
					const blob = await response.blob();
					const url = URL.createObjectURL(blob);
					setImageUrl(url);
				}
			} catch (error) {
				console.error('Error fetching image:', error);
			}
		};

		fetchImage();

		// Cleanup function to revoke blob URL
		return () => {
			if (imageUrl) {
				URL.revokeObjectURL(imageUrl);
			}
		};
	}, [exercise.id, imageUrl]);

	return (
		<Link className='exercise-card' to={`/exercise/${exercise.id}`}>
			<img
				src={imageUrl || 'https://placehold.co/400x400'}
				alt={exercise.name}
				loading='lazy'
			/>
			<Stack direction='row'>
				<Button
					sx={{
						ml: '21px',
						color: '#fff',
						background: '#ffa9a9',
						fontSize: '14px',
						borderRadius: '20px',
						textTransform: 'capitalize',
					}}
				>
					{exercise.bodyPart}
				</Button>
				<Button
					sx={{
						ml: '21px',
						color: '#fff',
						background: '#fcc757',
						fontSize: '14px',
						borderRadius: '20px',
						textTransform: 'capitalize',
					}}
				>
					{exercise.target}
				</Button>
			</Stack>
			<Typography
				ml='21px'
				color='#000'
				fontWeight='bold'
				mt='11px'
				pb='10px'
				textTransform='capitalize'
				fontSize='22px'
			>
				{exercise.name}
			</Typography>
		</Link>
	);
};

export default ExerciseCard;
